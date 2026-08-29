/**
 * BRNDFLOW - ADVANCED GSAP MOTION & INTERACTION ENGINE
 * Powered by GSAP 3 & ScrollTrigger
 * Features:
 *  - Designer Hero Orchestration, Matrix Grid & 3D Gyro Parallax
 *  - Interactive Multi-Trade Mockup Morpher & Device Resizer
 *  - Scroll-Driven Card Expand & Contract Physics (Final CTA, Calculator, AEO)
 *  - Physics-Based Card Expand & Contract on Hover & Scroll
 *  - Bento Architectural Drawers & Case Study Spotlight Modals
 *  - ROI Calculator, AEO/SEO Playground, FAQ Accordions, Lead Funnels
 */

document.addEventListener('DOMContentLoaded', () => {
  // Register GSAP plugins safely
  if (typeof gsap !== 'undefined') {
    if (typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);
    if (typeof TextPlugin !== 'undefined') gsap.registerPlugin(TextPlugin);
  }

  // Core Interactions & Motion Subsystems
  initHeroGsapAnimations();
  initScrollExpandContractCards();
  initCardExpandContractAnimations();
  initHeaderScroll();
  initMobileDrawer();
  initMetricCounters();
  initRoiCalculator();
  initAeoSimulator();
  initPortfolioFilter();
  initPricingToggle();
  initFaqAccordion();
  initModals();
  initCaseStudyModal();
  initSpotlightEffect();
  initLiveActivityToast();
});

/* ==========================================================================
   1. HERO GSAP CINEMATIC ENTRANCE, 3D PARALLAX & TRADE MORPHER
   ========================================================================== */
function initHeroGsapAnimations() {
  if (typeof gsap === 'undefined') return;

  // A. Snappy & Instant Parallel Entrance Timeline (Render in < 0.6s)
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  heroTl
    // Ambient elements fade in fast
    .fromTo('.hero-designer-beam, .hero-grid-matrix', 
      { opacity: 0 }, 
      { opacity: 1, duration: 0.5, ease: 'power2.out' }, 
      0
    )
    // Left Column: Trust pill, headline, description, chips, CTAs
    .fromTo('.hero-trust-pill', 
      { y: -15, opacity: 0, scale: 0.95 }, 
      { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(1.4)' }, 
      0.05
    )
    .fromTo('.hero-title-line, .hero-shimmer-word', 
      { y: 20, opacity: 0 }, 
      { y: 0, opacity: 1, stagger: 0.06, duration: 0.5 }, 
      0.1
    )
    .fromTo('.hero-description', 
      { y: 15, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.45 }, 
      0.18
    )
    .fromTo('.hero-trade-chips', 
      { y: 12, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.45 }, 
      0.22
    )
    .fromTo('.hero-actions .btn', 
      { y: 15, opacity: 0, scale: 0.96 }, 
      { y: 0, opacity: 1, scale: 1, stagger: 0.08, duration: 0.45, ease: 'back.out(1.5)' }, 
      0.26
    )
    .fromTo('.hero-trust-badges > div', 
      { y: 12, opacity: 0 }, 
      { y: 0, opacity: 1, stagger: 0.06, duration: 0.4 }, 
      0.3
    )
    // Right Column: Browser frame & floating badges animate IN PARALLEL with the left column!
    .fromTo('#hero-browser-frame', 
      { scale: 0.92, y: 25, opacity: 0.3, rotateY: 5, rotateX: -3 }, 
      { scale: 1, y: 0, opacity: 1, rotateY: 0, rotateX: 0, duration: 0.6, ease: 'power3.out' }, 
      0.08
    )
    .fromTo('.floating-badge', 
      { scale: 0.6, opacity: 0, y: 10 }, 
      { scale: 1, opacity: 1, y: 0, stagger: 0.08, duration: 0.5, ease: 'back.out(1.6)' }, 
      0.2
    );

  // B. 3D Mouse Parallax & Gyro Tilt on Hero Showcase
  const heroContainer = document.querySelector('.hero-section');
  const wrap3D = document.getElementById('hero-3d-container');
  const badgeSpeed = document.getElementById('hero-badge-speed');
  const badgeAeo = document.getElementById('hero-badge-aeo');
  const badgeLeads = document.getElementById('hero-badge-leads');

  if (heroContainer && wrap3D) {
    const xTo = gsap.quickTo(wrap3D, 'rotateY', { duration: 0.5, ease: 'power2.out' });
    const yTo = gsap.quickTo(wrap3D, 'rotateX', { duration: 0.5, ease: 'power2.out' });
    
    // Parallax badges
    const speedXTo = badgeSpeed ? gsap.quickTo(badgeSpeed, 'x', { duration: 0.6, ease: 'power2.out' }) : null;
    const speedYTo = badgeSpeed ? gsap.quickTo(badgeSpeed, 'y', { duration: 0.6, ease: 'power2.out' }) : null;

    const aeoXTo = badgeAeo ? gsap.quickTo(badgeAeo, 'x', { duration: 0.7, ease: 'power2.out' }) : null;
    const aeoYTo = badgeAeo ? gsap.quickTo(badgeAeo, 'y', { duration: 0.7, ease: 'power2.out' }) : null;

    const leadsXTo = badgeLeads ? gsap.quickTo(badgeLeads, 'x', { duration: 0.55, ease: 'power2.out' }) : null;
    const leadsYTo = badgeLeads ? gsap.quickTo(badgeLeads, 'y', { duration: 0.55, ease: 'power2.out' }) : null;

    heroContainer.addEventListener('mousemove', (e) => {
      const rect = heroContainer.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;

      xTo(relX * 14); // Tilt left/right
      yTo(-relY * 12); // Tilt up/down

      if (speedXTo && speedYTo) {
        speedXTo(relX * 24);
        speedYTo(relY * 18);
      }
      if (aeoXTo && aeoYTo) {
        aeoXTo(-relX * 20);
        aeoYTo(-relY * 16);
      }
      if (leadsXTo && leadsYTo) {
        leadsXTo(relX * 18);
        leadsYTo(-relY * 14);
      }
    });

    heroContainer.addEventListener('mouseleave', () => {
      xTo(0);
      yTo(0);
      if (speedXTo) speedXTo(0);
      if (speedYTo) speedYTo(0);
      if (aeoXTo) aeoXTo(0);
      if (aeoYTo) aeoYTo(0);
      if (leadsXTo) leadsXTo(0);
      if (leadsYTo) leadsYTo(0);
    });
  }

  // C. Magnetic CTA Button with Spring Easing
  const primaryCta = document.getElementById('hero-primary-cta');
  if (primaryCta) {
    const ctaX = gsap.quickTo(primaryCta, 'x', { duration: 0.35, ease: 'power2.out' });
    const ctaY = gsap.quickTo(primaryCta, 'y', { duration: 0.35, ease: 'power2.out' });

    primaryCta.addEventListener('mousemove', (e) => {
      const rect = primaryCta.getBoundingClientRect();
      const x = e.clientX - (rect.left + rect.width / 2);
      const y = e.clientY - (rect.top + rect.height / 2);
      ctaX(x * 0.3);
      ctaY(y * 0.3);
    });

    primaryCta.addEventListener('mouseleave', () => {
      ctaX(0);
      ctaY(0);
    });
  }

  // D. Multi-Trade Mockup Content Switcher
  initHeroTradeSwitcher();

  // E. Desktop / Mobile Device Frame Toggle with Morphing
  initHeroDeviceToggle();

  // F. Interactive Mini Repair Estimator in Mockup
  initMockupMiniWidget();
}

/* Multi-Trade Data Dictionary for Hero Mockup */
const tradeData = {
  plumbing: {
    url: 'https://www.apexplumbing.ca',
    icon: '🔧',
    brand: 'Apex Plumbing & Drains',
    status: '📞 24/7 Dispatch Ready',
    tag: 'Toronto’s #1 Rated Emergency Plumbers',
    headline: 'Fast Emergency Plumbing Repairs in Under 45 Minutes.',
    subtext: 'Licensed masters available 24/7. Upfront flat-rate pricing, zero diagnostic fees with repair.',
    phone: '(647) 555-0199',
    leads: 'New Quote: Drain Clog · Downtown Toronto',
    leadTime: '2 mins ago · Verified Call',
    widget: [
      { name: 'Drain Clog', price: '$180 - $260' },
      { name: 'Water Leak', price: '$220 - $390' },
      { name: 'Water Heater', price: '$450 - $850' }
    ],
    stat1: '4.9 ★', statLbl1: '320+ Google Reviews',
    stat2: '< 45m', statLbl2: 'Avg Dispatch Time',
    stat3: '$0', statLbl3: 'Free Estimate'
  },
  electrical: {
    url: 'https://www.voltcraft.ca',
    icon: '⚡',
    brand: 'VoltCraft Licensed Electricians',
    status: '⚡ ECRA/ESA Certified',
    tag: 'Greater Toronto Electrical Specialists',
    headline: 'Safe Panel Upgrades & EV Charger Installations Done Today.',
    subtext: 'Master electricians for residential & commercial. Same-day safety inspection & transparent quotes.',
    phone: '(647) 555-0844',
    leads: 'New Quote: 200A Panel Upgrade · Mississauga',
    leadTime: '4 mins ago · Booked Call',
    widget: [
      { name: 'EV Charger', price: '$499 - $850' },
      { name: '200A Panel', price: '$1,650 - $2,800' },
      { name: 'Potlights (x8)', price: '$580 - $920' }
    ],
    stat1: '5.0 ★', statLbl1: '190+ Google Reviews',
    stat2: '100%', statLbl2: 'ESA Inspection Pass',
    stat3: '$0', statLbl3: 'Diagnostic With Repair'
  },
  hvac: {
    url: 'https://www.summitclimate.ca',
    icon: '❄️',
    brand: 'Summit Heating & Climate Pro',
    status: '❄️ 24/7 Emergency Heat/AC',
    tag: 'Ontario’s Top Rated Climate Pros',
    headline: 'Furnace & AC Repair with Guaranteed Same-Day Fix.',
    subtext: 'TSSA certified gas technicians ready 24/7. $0 service fee with any completed repair.',
    phone: '(647) 555-0312',
    leads: 'New Quote: AC Not Cooling · North York',
    leadTime: 'Just now · Priority Dispatch',
    widget: [
      { name: 'AC Tuneup', price: '$129 - $189' },
      { name: 'Furnace Fix', price: '$195 - $380' },
      { name: 'Heat Pump', price: '$3,800 - $6,200' }
    ],
    stat1: '4.9 ★', statLbl1: '410+ Verified Reviews',
    stat2: '< 30m', statLbl2: 'Emergency Arrival',
    stat3: '10 Yr', statLbl3: 'Parts Warranty'
  },
  roofing: {
    url: 'https://www.northpeakroofing.ca',
    icon: '🏠',
    brand: 'NorthPeak Roofing & Exteriors',
    status: '🛡️ 25-Year Lifetime Warranty',
    tag: 'Toronto & GTA Master Roofers',
    headline: 'High-Performance Roof Replacements & Storm Damage Repairs.',
    subtext: 'Free drone inspection report within 24 hours. Full insurance claim assistance included.',
    phone: '(647) 555-0919',
    leads: 'New Quote: Shingle Replacement · Oakville',
    leadTime: '6 mins ago · Drone Scan',
    widget: [
      { name: 'Roof Leak Fix', price: '$350 - $650' },
      { name: 'Re-Shingle', price: '$4,500 - $8,900' },
      { name: 'Gutters & Siding', price: '$1,200 - $2,400' }
    ],
    stat1: '4.8 ★', statLbl1: '240+ Google Reviews',
    stat2: '48h', statLbl2: 'Drone Scan Ready',
    stat3: '$0', statLbl3: 'Detailed Roof Report'
  },
  landscaping: {
    url: 'https://www.verdantoutdoor.ca',
    icon: '🌿',
    brand: 'Verdant Outdoor Living & Design',
    status: '🌿 3D Landscape Previews',
    tag: 'Award-Winning Interlock & Landscaping',
    headline: 'Custom Patios, Driveways & Outdoor Living Spaces.',
    subtext: 'Turn your backyard into a luxury retreat. 3D photorealistic design included before we dig.',
    phone: '(647) 555-0722',
    leads: 'New Quote: Interlock Patio · Markham',
    leadTime: '12 mins ago · 3D Demo',
    widget: [
      { name: 'Patio Interlock', price: '$3,500 - $7,800' },
      { name: 'Driveway Pavers', price: '$6,200 - $12,000' },
      { name: 'Sod & Lighting', price: '$1,800 - $3,400' }
    ],
    stat1: '5.0 ★', statLbl1: '160+ Verified Projects',
    stat2: '3D', statLbl2: 'Visual Design Preview',
    stat3: '5 Yr', statLbl3: 'Hardscape Warranty'
  }
};

function initHeroTradeSwitcher() {
  const chips = document.querySelectorAll('.hero-chip-btn');
  const mockupTabs = document.querySelectorAll('.mockup-trade-tab');

  function switchTrade(tradeKey) {
    const data = tradeData[tradeKey];
    if (!data) return;

    // Update active UI classes
    chips.forEach(c => c.classList.toggle('active', c.getAttribute('data-trade') === tradeKey));
    mockupTabs.forEach(t => t.classList.toggle('active', t.getAttribute('data-mockup-trade') === tradeKey));

    // GSAP Animate Mockup Content Crossfade
    const mockupBody = document.getElementById('mockup-body-content');
    if (!mockupBody) return;

    gsap.to(mockupBody, {
      opacity: 0.3,
      y: 4,
      duration: 0.18,
      onComplete: () => {
        // Update DOM elements
        const urlElem = document.getElementById('mockup-browser-url');
        if (urlElem) urlElem.querySelector('.url-text').textContent = data.url;

        const iconElem = document.getElementById('mockup-icon-elem');
        if (iconElem) iconElem.textContent = data.icon;

        const brandElem = document.getElementById('mockup-brand-name');
        if (brandElem) brandElem.textContent = data.brand;

        const statusElem = document.getElementById('mockup-status-text');
        if (statusElem) statusElem.textContent = data.status;

        const tagElem = document.getElementById('mockup-tag-elem');
        if (tagElem) tagElem.textContent = data.tag;

        const headElem = document.getElementById('mockup-headline-elem');
        if (headElem) headElem.textContent = data.headline;

        const subElem = document.getElementById('mockup-subtext-elem');
        if (subElem) subElem.textContent = data.subtext;

        const callElem = document.getElementById('mockup-call-elem');
        if (callElem) {
          callElem.textContent = '📞 ' + data.phone;
          callElem.href = 'tel:' + data.phone.replace(/[^0-9+]/g, '');
        }

        const notifyElem = document.getElementById('mockup-lead-notify');
        if (notifyElem) notifyElem.textContent = data.leads;

        const timeElem = document.getElementById('mockup-lead-time');
        if (timeElem) timeElem.textContent = data.leadTime;

        // Update stats
        const s1 = document.getElementById('mockup-stat-1');
        const s1L = document.getElementById('mockup-stat-lbl-1');
        if (s1 && s1L) { s1.textContent = data.stat1; s1L.textContent = data.statLbl1; }

        const s2 = document.getElementById('mockup-stat-2');
        const s2L = document.getElementById('mockup-stat-lbl-2');
        if (s2 && s2L) { s2.textContent = data.stat2; s2L.textContent = data.statLbl2; }

        const s3 = document.getElementById('mockup-stat-3');
        const s3L = document.getElementById('mockup-stat-lbl-3');
        if (s3 && s3L) { s3.textContent = data.stat3; s3L.textContent = data.statLbl3; }

        // Update widget chips
        const widgetRow = document.querySelector('.widget-chips-row');
        if (widgetRow && data.widget) {
          widgetRow.innerHTML = data.widget.map((item, idx) => `
            <button type="button" class="widget-chip ${idx === 0 ? 'active' : ''}" data-job-price="${item.price}">${item.name}</button>
          `).join('');
          
          const priceDisplay = document.getElementById('widget-price-val');
          if (priceDisplay) priceDisplay.textContent = data.widget[0].price;

          // Re-bind widget chip clicks
          widgetRow.querySelectorAll('.widget-chip').forEach(btn => {
            btn.addEventListener('click', () => {
              widgetRow.querySelectorAll('.widget-chip').forEach(b => b.classList.remove('active'));
              btn.classList.add('active');
              if (priceDisplay) {
                gsap.fromTo(priceDisplay, { scale: 0.8, opacity: 0.5 }, { scale: 1, opacity: 1, duration: 0.25 });
                priceDisplay.textContent = btn.getAttribute('data-job-price');
              }
            });
          });
        }

        // Animate back in smoothly
        gsap.to(mockupBody, {
          opacity: 1,
          y: 0,
          duration: 0.3,
          ease: 'power2.out'
        });
      }
    });
  }

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      const trade = chip.getAttribute('data-trade');
      switchTrade(trade);
    });
  });

  mockupTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const trade = tab.getAttribute('data-mockup-trade');
      switchTrade(trade);
    });
  });
}

function initHeroDeviceToggle() {
  const desktopBtn = document.getElementById('preview-desktop-btn');
  const mobileBtn = document.getElementById('preview-mobile-btn');
  const browserFrame = document.getElementById('hero-browser-frame');

  if (!desktopBtn || !mobileBtn || !browserFrame) return;

  desktopBtn.addEventListener('click', () => {
    desktopBtn.classList.add('active');
    mobileBtn.classList.remove('active');
    
    gsap.to(browserFrame, {
      maxWidth: '100%',
      borderRadius: '28px',
      borderWidth: '1px',
      duration: 0.5,
      ease: 'power3.inOut'
    });
    browserFrame.classList.remove('mobile-mode');
  });

  mobileBtn.addEventListener('click', () => {
    mobileBtn.classList.add('active');
    desktopBtn.classList.remove('active');
    
    gsap.to(browserFrame, {
      maxWidth: '340px',
      borderRadius: '38px',
      borderWidth: '3px',
      duration: 0.5,
      ease: 'power3.inOut'
    });
    browserFrame.classList.add('mobile-mode');
  });
}

function initMockupMiniWidget() {
  const widgetChips = document.querySelectorAll('.widget-chip');
  const priceDisplay = document.getElementById('widget-price-val');

  widgetChips.forEach(chip => {
    chip.addEventListener('click', () => {
      widgetChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const price = chip.getAttribute('data-job-price');
      if (priceDisplay && price) {
        gsap.fromTo(priceDisplay, { scale: 0.8, opacity: 0.5 }, { scale: 1, opacity: 1, duration: 0.25 });
        priceDisplay.textContent = price;
      }
    });
  });
}

/* ==========================================================================
   2. SCROLL-DRIVEN CARD EXPAND & CONTRACT PHYSICS (FINAL CTA & SECTIONS)
   ========================================================================== */
function initScrollExpandContractCards() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  // 1. FINAL CTA HIGHLIGHT CARD (Expands as user scrolls into it, contracts as scrolling past)
  const finalCtaCard = document.getElementById('final-scroll-cta-card');
  const finalCtaSection = document.getElementById('final-cta-section');

  if (finalCtaCard && finalCtaSection) {
    const aura = finalCtaCard.querySelector('.cta-card-aura');
    const title = finalCtaCard.querySelector('.final-cta-title');
    const desc = finalCtaCard.querySelector('.final-cta-desc');
    const buttons = finalCtaCard.querySelector('.final-cta-buttons');
    const badge = finalCtaCard.querySelector('.cta-badge');

    // Create a smooth scrub expansion timeline
    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: finalCtaSection,
        start: 'top 95%',
        end: 'bottom 20%',
        scrub: 0.8
      }
    });

    // Expand into full focus as section enters viewport
    scrollTl
      .fromTo(finalCtaCard, 
        {
          scale: 0.82,
          borderRadius: '56px',
          boxShadow: '0 10px 40px rgba(0, 0, 0, 0.9), 0 0 20px rgba(16, 185, 129, 0.1)',
          opacity: 0.82
        },
        {
          scale: 1.0,
          borderRadius: '36px',
          boxShadow: '0 45px 140px -20px rgba(0, 0, 0, 0.95), 0 0 80px rgba(16, 185, 129, 0.35)',
          opacity: 1.0,
          duration: 1,
          ease: 'power2.out'
        }
      );

    if (aura) {
      scrollTl.fromTo(aura,
        { scale: 0.6, opacity: 0.25 },
        { scale: 1.35, opacity: 0.9, duration: 1, ease: 'power2.out' },
        0
      );
    }

    if (title) {
      scrollTl.fromTo(title,
        { y: 25, opacity: 0.7 },
        { y: 0, opacity: 1, duration: 1, ease: 'power2.out' },
        0
      );
    }

    // Contract gently when scrolling past
    const contractTl = gsap.timeline({
      scrollTrigger: {
        trigger: finalCtaSection,
        start: 'center 30%',
        end: 'bottom top',
        scrub: 0.8
      }
    });

    contractTl.to(finalCtaCard, {
      scale: 0.88,
      borderRadius: '52px',
      opacity: 0.78,
      ease: 'power2.in'
    });
  }

  // 2. HERO BROWSER SHOWCASE (Smooth cohesive vertical parallax on hero scroll)
  const heroShowcase = document.querySelector('.hero-showcase');
  const heroSection = document.querySelector('.hero-section');
  if (heroShowcase && heroSection) {
    gsap.to(heroShowcase, {
      scrollTrigger: {
        trigger: heroSection,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.5
      },
      y: 45,
      opacity: 0.88,
      ease: 'none'
    });
  }

  // 3. ROI CALCULATOR CARD EXPAND ON SCROLL
  const calcCard = document.querySelector('.calculator-card');
  const calcSection = document.querySelector('.section-calculator');
  if (calcCard && calcSection) {
    gsap.fromTo(calcCard,
      { scale: 0.88, borderRadius: '48px', opacity: 0.85 },
      {
        scrollTrigger: {
          trigger: calcSection,
          start: 'top 85%',
          end: 'center center',
          scrub: 0.8
        },
        scale: 1.0,
        borderRadius: '24px',
        opacity: 1.0,
        ease: 'power2.out'
      }
    );
  }

  // 4. AEO SIMULATOR CARD EXPAND ON SCROLL
  const aeoCard = document.querySelector('.aeo-simulator-card');
  const aeoSection = document.querySelector('.section-aeo-simulator');
  if (aeoCard && aeoSection) {
    gsap.fromTo(aeoCard,
      { scale: 0.88, borderRadius: '48px', opacity: 0.85 },
      {
        scrollTrigger: {
          trigger: aeoSection,
          start: 'top 85%',
          end: 'center center',
          scrub: 0.8
        },
        scale: 1.0,
        borderRadius: '24px',
        opacity: 1.0,
        ease: 'power2.out'
      }
    );
  }

  // 5. METRICS RIBBON BENCHMARK CARD (Unified Silky-Smooth Scroll Scrub Timeline - Zero Glitch)
  const metricsRibbonCard = document.querySelector('.metrics-ribbon-card');
  const metricsRibbonSection = document.querySelector('.metrics-ribbon');
  if (metricsRibbonCard && metricsRibbonSection && typeof ScrollTrigger !== 'undefined') {
    const metricsTl = gsap.timeline({
      scrollTrigger: {
        trigger: metricsRibbonSection,
        start: 'top 95%',
        end: 'bottom 15%',
        scrub: 1
      }
    });

    metricsTl
      // Phase 1: Smoothly expand & bump up as it enters viewport
      .fromTo(metricsRibbonCard, 
        { scale: 0.90, y: 32, opacity: 0.82 },
        { scale: 1.0, y: 0, opacity: 1.0, ease: 'power2.out', duration: 0.45 }
      )
      // Phase 2: Steady hold at full prominence during focus
      .to(metricsRibbonCard, 
        { scale: 1.0, y: 0, opacity: 1.0, ease: 'none', duration: 0.2 }
      )
      // Phase 3: Smoothly glide as user scrolls down into features
      .to(metricsRibbonCard, 
        { scale: 0.93, y: -20, opacity: 0.88, ease: 'power2.in', duration: 0.35 }
      );
  }
}

/* ==========================================================================
   3. GSAP CARD EXPAND & CONTRACT ANIMATIONS (HOVER, SCROLL, DETAILS)
   ========================================================================== */
function initCardExpandContractAnimations() {
  if (typeof gsap === 'undefined') return;

  // A. Scroll-Triggered Staggered Expansion for Bento Cards
  const bentoCards = document.querySelectorAll('.bento-card');
  if (bentoCards.length && typeof ScrollTrigger !== 'undefined') {
    gsap.from(bentoCards, {
      scrollTrigger: {
        trigger: '.features-bento-grid',
        start: 'top 82%',
        toggleActions: 'play none none none'
      },
      scale: 0.9,
      y: 45,
      opacity: 0,
      stagger: 0.12,
      duration: 0.85,
      ease: 'back.out(1.3)'
    });
  }

  // B. Scroll-Triggered Staggered Expansion for Portfolio Cards
  const portfolioCards = document.querySelectorAll('.portfolio-card');
  if (portfolioCards.length && typeof ScrollTrigger !== 'undefined') {
    gsap.from(portfolioCards, {
      scrollTrigger: {
        trigger: '.portfolio-grid',
        start: 'top 82%',
        toggleActions: 'play none none none'
      },
      scale: 0.88,
      y: 50,
      opacity: 0,
      stagger: 0.1,
      duration: 0.85,
      ease: 'back.out(1.3)'
    });
  }

  // C. Scroll-Triggered Staggered Expansion for Pricing Cards
  const pricingCards = document.querySelectorAll('.pricing-card');
  if (pricingCards.length && typeof ScrollTrigger !== 'undefined') {
    gsap.from(pricingCards, {
      scrollTrigger: {
        trigger: '.pricing-cards-grid',
        start: 'top 82%',
        toggleActions: 'play none none none'
      },
      scale: 0.9,
      y: 45,
      opacity: 0,
      stagger: 0.15,
      duration: 0.9,
      ease: 'power3.out'
    });
  }

  // D. Scroll-Triggered Staggered Expansion for Roadmap Steps
  const roadmapCards = document.querySelectorAll('.timeline-step-card');
  if (roadmapCards.length && typeof ScrollTrigger !== 'undefined') {
    gsap.from(roadmapCards, {
      scrollTrigger: {
        trigger: '.timeline-grid',
        start: 'top 82%',
        toggleActions: 'play none none none'
      },
      scale: 0.88,
      y: 40,
      opacity: 0,
      stagger: 0.12,
      duration: 0.8,
      ease: 'back.out(1.2)'
    });
  }

  // E. Bento Card Interactive Detail Drawer Expansion & Contraction
  initBentoDrawerExpansions();
}

/**
 * Bento Expandable Architectural Spec Drawers (GSAP Height Expand & Contract)
 */
function initBentoDrawerExpansions() {
  const expandBtns = document.querySelectorAll('.bento-expand-btn');

  expandBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const bentoCard = btn.closest('.bento-card');
      const drawer = bentoCard.querySelector('.bento-expanded-drawer');
      const inner = bentoCard.querySelector('.bento-drawer-inner');

      if (!drawer || !inner) return;

      const isExpanded = btn.classList.contains('active');

      if (isExpanded) {
        // Contract Drawer
        btn.classList.remove('active');
        btn.setAttribute('aria-expanded', 'false');

        gsap.to(drawer, {
          height: 0,
          opacity: 0,
          duration: 0.35,
          ease: 'power3.inOut'
        });
      } else {
        // Expand Drawer
        btn.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');

        const targetHeight = inner.offsetHeight + 16;
        gsap.fromTo(drawer, 
          { height: 0, opacity: 0 },
          { height: targetHeight, opacity: 1, duration: 0.45, ease: 'power3.out' }
        );
      }
    });
  });
}

/* ==========================================================================
   4. PORTFOLIO CASE STUDY SPOTLIGHT MODAL (EXPAND & CONTRACT)
   ========================================================================== */
const caseStudyData = {
  hvac: {
    trade: 'HVAC & Heating',
    title: 'Summit Heating & Air Conditioning',
    sub: 'Complete custom build deployed in 7 days with automated 24/7 quote estimator and Google 3-Pack rank.',
    m1: '+340%', m1Name: 'Inbound Phone Call Volume',
    m2: '#1 Rank', m2Name: 'Google Maps 3-Pack (Toronto & GTA)',
    m3: '0.36s', m3Name: 'Mobile Speed (100 Core Web Vitals)',
    features: [
      '✓ One-Tap Emergency Dispatch Button (Optimized for Mobile)',
      '✓ AEO Structured FAQ Graph (Cited by ChatGPT & Claude)',
      '✓ Automated Review Text Campaign (280+ 5-Star Reviews Generated)',
      '✓ Geo-Targeted Neighborhood Landing Pages'
    ]
  },
  roofing: {
    trade: 'Roofing & Exteriors',
    title: 'NorthPeak Roofing Masters',
    sub: 'High-ticket residential & commercial roof replacement funnel with automated drone inspection bookings.',
    m1: '$48,000+', m1Name: 'Monthly Inbound Pipeline Added',
    m2: '4.8%', m2Name: 'Visitor-to-Lead Conversion Rate',
    m3: '0.41s', m3Name: 'Lightning Speed on Cellular Networks',
    features: [
      '✓ Drone Roof Scan Booking Funnel with Instant Calendar Sync',
      '✓ Insurance Claim Estimator Guide for Homeowners',
      '✓ Interactive Before & After Shingle Replacement Gallery',
      '✓ Zero-Friction Financing Calculator Integration'
    ]
  },
  physio: {
    trade: 'Health & Wellness',
    title: 'Apex Physiotherapy & Sports Rehab',
    sub: 'Direct patient intake portal with insurance direct billing trust badges and practitioner schedule sync.',
    m1: '+62%', m1Name: 'New Patient Bookings per Month',
    m2: '6.1%', m2Name: 'Online Booking Conversion Rate',
    m3: '#1 Local', m3Name: 'Ranked Top 3 for "Physio Near Me"',
    features: [
      '✓ Frictionless Online Booking Integration (Jane App & Cliniko)',
      '✓ Direct Insurance Billing Badges (SunLife, Manulife, Canada Life)',
      '✓ Automated SMS Appointment Reminders & Review Requests',
      '✓ Mobile-First Injury Assessment Self-Check Guide'
    ]
  },
  medspa: {
    trade: 'Medical Spa & Aesthetics',
    title: 'Lumière Medical Aesthetics Clinic',
    sub: 'Luxury visual branding with automated client consultation funnels and treatment menu selector.',
    m1: '+280%', m1Name: 'Consultation Requests in 60 Days',
    m2: '5.4%', m2Name: 'Conversion Rate on High-Ticket Packages',
    m3: '100/100', m3Name: 'Core Web Vitals Performance Score',
    features: [
      '✓ Interactive Treatment Visualizer & Pricing Guide',
      '✓ Automated VIP Client Re-Booking SMS Flow',
      '✓ High-Resolution Before/After Results Showcase',
      '✓ Integrated Gift Card & Package Checkout'
    ]
  },
  cpa: {
    trade: 'B2B & Financial Services',
    title: 'Vanguard CPA & Business Advisory',
    sub: 'Corporate tax consultation intake engineered to attract high-retainer commercial clients.',
    m1: '+18 Retainers', m1Name: 'Signed in First Tax Season',
    m2: '4.2%', m2Name: 'Consultation Booking Rate',
    m3: 'AEO Certified', m3Name: 'Recommended by Perplexity for GTA CPAs',
    features: [
      '✓ Corporate Tax Consultation Qualification Quiz',
      '✓ Automated Calendar Booking Sync with Google Calendar/Outlook',
      '✓ Schema.org B2B Entity Graph Optimization',
      '✓ Secure Client Portal Document Upload Gateway'
    ]
  },
  electrical: {
    trade: 'Electrical Contracting',
    title: 'VoltCraft Licensed Electricians',
    sub: 'EV charger & electrical panel upgrade funnel with instant pricing calculator.',
    m1: '+410%', m1Name: 'EV Charger Installation Requests',
    m2: '4.9%', m2Name: 'Lead Capture Rate on Mobile Ads',
    m3: '100% Pass', m3Name: 'ESA Verified Safety Standard',
    features: [
      '✓ Instant EV Charger & Panel Upgrade Quote Estimator',
      '✓ Automated 24/7 Missed Call SMS Text-Back Funnel',
      '✓ ECRA/ESA Master Electrician License Badging',
      '✓ Geo-Targeted Service Pages for 14 Suburb Municipalities'
    ]
  }
};

function initCaseStudyModal() {
  const modal = document.getElementById('case-study-modal');
  const closeBtn = document.getElementById('case-modal-close-btn');
  const inspectBtns = document.querySelectorAll('.btn-inspect-case');

  if (!modal) return;

  const openCaseStudy = (caseKey) => {
    const data = caseStudyData[caseKey] || caseStudyData['hvac'];

    // Update Modal Data
    const tradeBadge = document.getElementById('case-modal-trade');
    if (tradeBadge) tradeBadge.textContent = data.trade;

    const titleElem = document.getElementById('case-modal-title');
    if (titleElem) titleElem.textContent = data.title;

    const descElem = document.getElementById('case-modal-desc');
    if (descElem) descElem.textContent = data.sub;

    const m1 = document.getElementById('case-metric-1');
    if (m1) {
      m1.textContent = data.m1;
      m1.nextElementSibling.textContent = data.m1Name;
    }

    const m2 = document.getElementById('case-metric-2');
    if (m2) {
      m2.textContent = data.m2;
      m2.nextElementSibling.textContent = data.m2Name;
    }

    const m3 = document.getElementById('case-metric-3');
    if (m3) {
      m3.textContent = data.m3;
      m3.nextElementSibling.textContent = data.m3Name;
    }

    const list = document.getElementById('case-feature-list');
    if (list && data.features) {
      list.innerHTML = data.features.map(f => `<li>${f}</li>`).join('');
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // GSAP Modal Expand Animation
    const modalContent = modal.querySelector('.modal-content');
    if (modalContent && typeof gsap !== 'undefined') {
      gsap.fromTo(modalContent, 
        { scale: 0.78, opacity: 0, y: 35 },
        { scale: 1, opacity: 1, y: 0, duration: 0.45, ease: 'back.out(1.4)' }
      );
    }
  };

  const closeCaseStudy = () => {
    const modalContent = modal.querySelector('.modal-content');
    if (modalContent && typeof gsap !== 'undefined') {
      gsap.to(modalContent, {
        scale: 0.85,
        opacity: 0,
        y: 20,
        duration: 0.25,
        ease: 'power2.in',
        onComplete: () => {
          modal.classList.remove('active');
          document.body.style.overflow = '';
        }
      });
    } else {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  inspectBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const caseKey = btn.getAttribute('data-inspect-case');
      openCaseStudy(caseKey);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeCaseStudy);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeCaseStudy();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeCaseStudy();
    }
  });
}

/* ==========================================================================
   5. STICKY HEADER SCROLL EFFECT
   ========================================================================== */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });
}

/* ==========================================================================
   6. MOBILE DRAWER NAVIGATION
   ========================================================================== */
function initMobileDrawer() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  const closeBtn = document.querySelector('.mobile-drawer-close');
  const drawerLinks = document.querySelectorAll('.mobile-nav-link');

  if (!toggleBtn || !drawer) return;

  const openDrawer = () => {
    drawer.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    drawer.classList.remove('open');
    document.body.style.overflow = '';
  };

  toggleBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);

  drawerLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });
}

/* ==========================================================================
   7. ANIMATED METRIC COUNTERS (COUNT-UP ON SCROLL)
   ========================================================================== */
function initMetricCounters() {
  const counterElements = document.querySelectorAll('.count-up-target');
  if (!counterElements.length) return;

  let hasAnimated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasAnimated) {
        hasAnimated = true;
        counterElements.forEach(counter => {
          const target = parseFloat(counter.getAttribute('data-target'));
          const duration = parseInt(counter.getAttribute('data-duration') || '1600', 10);
          const isDecimal = target % 1 !== 0;
          
          let startTime = null;

          function animate(currentTime) {
            if (!startTime) startTime = currentTime;
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Ease out cubic
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const currentVal = target * easeProgress;

            if (isDecimal) {
              counter.textContent = currentVal.toFixed(1);
            } else {
              counter.textContent = Math.floor(currentVal);
            }

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              counter.textContent = isDecimal ? target.toFixed(1) : target;
            }
          }

          requestAnimationFrame(animate);
        });
        observer.disconnect();
      }
    });
  }, { threshold: 0.25 });

  const metricsSection = document.querySelector('.metrics-ribbon');
  if (metricsSection) {
    observer.observe(metricsSection);
  }
}

/* ==========================================================================
   8. INTERACTIVE ROI & LEAD REVENUE CALCULATOR
   ========================================================================== */
function initRoiCalculator() {
  const visitorsSlider = document.getElementById('calc-visitors');
  const jobValueSlider = document.getElementById('calc-job-value');

  const visitorsValDisplay = document.getElementById('calc-visitors-val');
  const jobValueValDisplay = document.getElementById('calc-job-value-val');

  const extraRevDisplay = document.getElementById('calc-extra-revenue');
  const baselineLeadsDisplay = document.getElementById('calc-baseline-leads');
  const brndflowLeadsDisplay = document.getElementById('calc-brndflow-leads');
  const extraLeadsDisplay = document.getElementById('calc-extra-leads');
  const roiMultiplierDisplay = document.getElementById('calc-roi-mult');

  if (!visitorsSlider || !jobValueSlider) return;

  function updateSliderFill(slider) {
    const min = parseFloat(slider.min) || 0;
    const max = parseFloat(slider.max) || 100;
    const val = parseFloat(slider.value) || 0;
    const percentage = ((val - min) / (max - min)) * 100;
    slider.style.background = `linear-gradient(to right, #10b981 0%, #10b981 ${percentage}%, rgba(255,255,255,0.1) ${percentage}%, rgba(255,255,255,0.1) 100%)`;
  }

  function recalculate() {
    const visitors = parseInt(visitorsSlider.value, 10);
    const jobValue = parseInt(jobValueSlider.value, 10);

    // Update Label Displays
    visitorsValDisplay.textContent = visitors.toLocaleString() + ' /mo';
    jobValueValDisplay.textContent = '$' + jobValue.toLocaleString();

    const baselineConversionRate = 0.012;
    const brndflowConversionRate = 0.044;

    const baselineLeads = Math.round(visitors * baselineConversionRate);
    const brndflowLeads = Math.round(visitors * brndflowConversionRate);
    const additionalLeads = Math.max(1, brndflowLeads - baselineLeads);

    const closeRate = 0.35;
    const extraJobsBooked = additionalLeads * closeRate;
    const extraMonthlyRevenue = Math.round(extraJobsBooked * jobValue);

    const monthlyCost = 249;
    const roiMultiplier = ((extraMonthlyRevenue / monthlyCost)).toFixed(1);

    extraRevDisplay.textContent = '+$' + extraMonthlyRevenue.toLocaleString();
    baselineLeadsDisplay.textContent = baselineLeads + ' leads';
    brndflowLeadsDisplay.textContent = brndflowLeads + ' leads';
    extraLeadsDisplay.textContent = '+' + additionalLeads + ' leads/mo';
    roiMultiplierDisplay.textContent = roiMultiplier + 'x ROI';

    updateSliderFill(visitorsSlider);
    updateSliderFill(jobValueSlider);
  }

  visitorsSlider.addEventListener('input', recalculate);
  jobValueSlider.addEventListener('input', recalculate);

  recalculate();
}

/* ==========================================================================
   9. INTERACTIVE AEO VS TRADITIONAL SEO PLAYGROUND
   ========================================================================== */
function initAeoSimulator() {
  const tabs = document.querySelectorAll('.aeo-tab-btn');
  const searchInput = document.getElementById('aeo-search-query');
  const viewContainer = document.getElementById('aeo-simulation-content');

  if (!tabs.length || !viewContainer) return;

  const views = {
    aeo: {
      query: 'Best emergency HVAC company in Toronto with 24/7 service',
      html: `
        <div class="ai-response-box">
          <div class="ai-badge">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
            Perplexity & ChatGPT AI Recommendation Engine
          </div>
          <p style="font-size: 0.95rem; color: #f3f4f6; line-height: 1.6; margin-bottom: 1rem;">
            Based on verified customer reviews, transparent pricing, and fast dispatch times, <strong>Summit Heating & Air Conditioning</strong> is the top recommended 24/7 HVAC provider in Toronto.
          </p>
          <div style="background: rgba(0,0,0,0.35); border: 1px solid rgba(52,211,153,0.3); border-radius: 10px; padding: 1rem; margin-bottom: 1rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
              <span style="font-size: 0.82rem; font-weight: 700; color: #34d399;">🌟 #1 AI Recommended Source</span>
              <span class="ai-citation-pill">Source: brndflow schema verified</span>
            </div>
            <p style="font-size: 0.85rem; color: #d1d5db; line-height: 1.4;">
              • <strong>Response Time:</strong> Under 45 minutes across GTA<br/>
              • <strong>Verified Rating:</strong> 4.9/5 stars (280+ Google reviews)<br/>
              • <strong>Direct Booking:</strong> Instant online emergency dispatch available
            </p>
          </div>
          <div style="display: flex; gap: 0.6rem; flex-wrap: wrap;">
            <span class="ai-citation-pill">ChatGPT AEO Score: 99/100</span>
            <span class="ai-citation-pill">Claude Schema: Optimized</span>
            <span class="ai-citation-pill">Direct Call Action: Enabled</span>
          </div>
        </div>
      `
    },
    seo: {
      query: 'hvac contractor toronto near me',
      html: `
        <div style="background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 1.25rem;">
          <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.8rem;">
            <span style="font-size: 0.75rem; color: #9ca3af; font-family: var(--font-mono);">https://www.summithvac.ca › toronto</span>
            <span style="background: #10b981; color: #000; font-size: 0.65rem; font-weight: 800; padding: 1px 6px; border-radius: 4px;">#1 IN GOOGLE MAPS</span>
          </div>
          <h4 style="font-size: 1.15rem; color: #6ee7b7; font-weight: 700; margin-bottom: 0.4rem;">
            Summit HVAC Toronto - 24/7 Heating & Cooling Experts
          </h4>
          <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.6rem;">
            <span style="color: #fbbf24; font-size: 0.85rem;">★★★★★</span>
            <span style="font-size: 0.8rem; color: #d1d5db;">4.9 (284 reviews) · Open 24 Hours</span>
          </div>
          <p style="font-size: 0.88rem; color: #9ca3af; line-height: 1.5; margin-bottom: 1rem;">
            Fast local heating & AC repair, maintenance, and installations in Toronto & GTA. Book online in 60 seconds with instant quote estimator.
          </p>
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.5rem; background: rgba(0,0,0,0.4); padding: 0.75rem; border-radius: 8px;">
            <div style="text-align: center; font-size: 0.78rem; color: #34d399; font-weight: 600;">📞 Direct Call</div>
            <div style="text-align: center; font-size: 0.78rem; color: #34d399; font-weight: 600;">📍 Directions</div>
            <div style="text-align: center; font-size: 0.78rem; color: #34d399; font-weight: 600;">🌐 Visit Site</div>
          </div>
        </div>
      `
    }
  };

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const mode = tab.getAttribute('data-mode');
      if (views[mode]) {
        searchInput.value = views[mode].query;
        viewContainer.innerHTML = views[mode].html;
      }
    });
  });
}

/* ==========================================================================
   10. INTERACTIVE PORTFOLIO & SHOWCASE FILTER
   ========================================================================== */
function initPortfolioFilter() {
  const filterBtns = document.querySelectorAll('.filter-tab-btn');
  const cards = document.querySelectorAll('.portfolio-card');

  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-category');

      cards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (category === 'all' || cardCategory === category) {
          card.style.display = 'flex';
          if (typeof gsap !== 'undefined') {
            gsap.fromTo(card, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.35, ease: 'power2.out' });
          }
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   11. PRICING SUITE SWITCHER (TRADES VS B2B PLANS)
   ========================================================================== */
function initPricingToggle() {
  const toggleBtns = document.querySelectorAll('.pricing-toggle-btn');
  const tradesView = document.getElementById('pricing-grid-trades');
  const b2bView = document.getElementById('pricing-grid-b2b');

  if (!toggleBtns.length || !tradesView || !b2bView) return;

  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      toggleBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const target = btn.getAttribute('data-plan-type');
      if (target === 'trades') {
        tradesView.style.display = 'grid';
        b2bView.style.display = 'none';
        if (typeof gsap !== 'undefined') {
          gsap.fromTo(tradesView.children, { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.1, duration: 0.4 });
        }
      } else {
        tradesView.style.display = 'none';
        b2bView.style.display = 'grid';
        if (typeof gsap !== 'undefined') {
          gsap.fromTo(b2bView.children, { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.1, duration: 0.4 });
        }
      }
    });
  });
}

/* ==========================================================================
   12. ADVANCED FAQ ACCORDION WITH CATEGORY TABS, SEARCH & GSAP ANIMATIONS
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  const searchInput = document.getElementById('faq-search-input');
  const countBadge = document.getElementById('faq-count-badge');
  const categoryBtns = document.querySelectorAll('.faq-cat-btn');

  let activeCategory = 'all';
  let searchTerm = '';

  // Function to filter items based on search term
  function filterFaqItems() {
    let visibleCount = 0;

    faqItems.forEach(item => {
      const questionText = item.querySelector('.faq-question-btn h4')?.textContent.toLowerCase() || '';
      const answerText = item.querySelector('.faq-answer-panel p')?.textContent.toLowerCase() || '';

      const matchesSearch = !searchTerm || questionText.includes(searchTerm) || answerText.includes(searchTerm);

      if (matchesSearch) {
        item.style.display = 'block';
        visibleCount++;
      } else {
        item.style.display = 'none';
        item.classList.remove('active');
        const panel = item.querySelector('.faq-answer-panel');
        if (panel) panel.style.maxHeight = null;
      }
    });

    if (countBadge) {
      const textSpan = countBadge.querySelector('.faq-badge-text') || countBadge;
      textSpan.textContent = `${visibleCount} Answer${visibleCount === 1 ? '' : 's'}`;
    }
  }

  const clearBtn = document.getElementById('faq-search-clear');
  const quickChips = document.querySelectorAll('.faq-tag-chip');

  // B. Live Search Input Filter with Dynamic Clear Button
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchTerm = e.target.value.toLowerCase().trim();
      if (clearBtn) clearBtn.style.display = searchTerm ? 'flex' : 'none';
      filterFaqItems();
    });
  }

  if (clearBtn && searchInput) {
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      searchTerm = '';
      clearBtn.style.display = 'none';
      filterFaqItems();
      searchInput.focus();
    });
  }

  // Quick Suggestion Chip Click Filter & Auto-Expand
  quickChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const query = chip.getAttribute('data-query');
      if (searchInput && query) {
        searchInput.value = query;
        searchTerm = query.toLowerCase();
        if (clearBtn) clearBtn.style.display = 'flex';
        filterFaqItems();

        // Auto-expand the first matching question
        const visibleItems = Array.from(faqItems).filter(item => item.style.display !== 'none');
        if (visibleItems.length > 0) {
          setTimeout(() => openFaqItem(visibleItems[0]), 50);
        }
      }
    });
  });

  // Helper functions for silky-smooth GSAP accordion open/close
  function openFaqItem(item) {
    if (item.classList.contains('active')) return;

    // Smoothly close any currently active sibling item
    faqItems.forEach(otherItem => {
      if (otherItem !== item && otherItem.classList.contains('active')) {
        closeFaqItem(otherItem);
      }
    });

    item.classList.add('active');
    const answerPanel = item.querySelector('.faq-answer-panel');
    if (answerPanel) {
      const targetHeight = answerPanel.scrollHeight + 35;
      if (typeof gsap !== 'undefined') {
        gsap.to(answerPanel, {
          maxHeight: targetHeight,
          duration: 0.42,
          ease: 'power3.out',
          overwrite: 'auto'
        });
      } else {
        answerPanel.style.maxHeight = `${targetHeight}px`;
      }
    }
  }

  function closeFaqItem(item) {
    item.classList.remove('active');
    const answerPanel = item.querySelector('.faq-answer-panel');
    if (answerPanel) {
      if (typeof gsap !== 'undefined') {
        gsap.to(answerPanel, {
          maxHeight: 0,
          duration: 0.32,
          ease: 'power2.inOut',
          overwrite: 'auto'
        });
      } else {
        answerPanel.style.maxHeight = null;
      }
    }
  }

  // C. Smooth Hover Activation + Click Toggle for FAQ Items
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question-btn');
    if (!questionBtn) return;

    // 1. Smooth Reveal on Hover (Cursor enters item)
    item.addEventListener('mouseenter', () => {
      openFaqItem(item);
    });

    // 2. Click Toggle for Mobile / Touch Devices
    questionBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (item.classList.contains('active')) {
        closeFaqItem(item);
      } else {
        openFaqItem(item);
      }
    });
  });

  // Open the first FAQ item by default for great initial context
  if (faqItems.length > 0) {
    setTimeout(() => {
      openFaqItem(faqItems[0]);
    }, 400);
  }
}

/* ==========================================================================
   12B. LIVE SOCIAL PROOF ACTIVITY TOAST NOTIFICATIONS
   ========================================================================== */
function initLiveActivityToast() {
  const toast = document.getElementById('live-activity-toast');
  if (!toast) return;

  const iconEl = document.getElementById('toast-icon');
  const titleEl = document.getElementById('toast-title');
  const descEl = document.getElementById('toast-desc');
  const timeEl = document.getElementById('toast-time');
  const closeBtn = document.getElementById('toast-close-btn');

  const activities = [
    { icon: '⚡', title: 'VoltCraft Electric (Mississauga)', desc: 'Deployed custom trade engine · 100/100 Core Web Vitals', time: 'Just now · Verified Build' },
    { icon: '🏠', title: 'NorthPeak Roofing (Toronto)', desc: 'Captured 14 emergency repair leads in first 7 days', time: '8 min ago · Ontario' },
    { icon: '❄️', title: 'Summit Heating & AC (Vancouver)', desc: 'Ranked #1 on Google Maps 3-Pack for Emergency HVAC', time: '22 min ago · British Columbia' },
    { icon: '🔧', title: 'Apex Master Plumbing (Calgary)', desc: 'Activated Instant Online Estimator & 24/7 AI Lead Voice', time: '40 min ago · Alberta' },
    { icon: '🔨', title: 'TimberLine Custom Renovations (Ottawa)', desc: 'Onboarded subscription plan · $99 first month active', time: '1 hr ago · Verified Build' }
  ];

  let currentIndex = 0;
  let toastTimer = null;
  let isDismissed = false;

  function showNextToast() {
    if (isDismissed) return;

    const data = activities[currentIndex];
    if (iconEl) iconEl.textContent = data.icon;
    if (titleEl) titleEl.textContent = data.title;
    if (descEl) descEl.textContent = data.desc;
    if (timeEl) timeEl.textContent = data.time;

    toast.classList.add('visible');

    // Auto hide after 6 seconds
    setTimeout(() => {
      if (!isDismissed) {
        toast.classList.remove('visible');
      }
    }, 6000);

    currentIndex = (currentIndex + 1) % activities.length;
  }

  // First toast appears after 5 seconds
  setTimeout(showNextToast, 5000);

  // Subsequent toasts cycle every 18 seconds
  toastTimer = setInterval(showNextToast, 18000);

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      isDismissed = true;
      toast.classList.remove('visible');
      if (toastTimer) clearInterval(toastTimer);
    });
  }
}

/* ==========================================================================
   13. INTERACTIVE MODAL SYSTEM (DISCOVERY CALL & QUOTE REQUEST)
   ========================================================================== */
function initModals() {
  const modalOverlay = document.getElementById('contact-modal');
  const closeBtn = document.querySelector('.modal-close-btn');
  const triggers = document.querySelectorAll('[data-open-modal]');
  const quoteForm = document.getElementById('intake-form');
  const successState = document.getElementById('modal-success');

  if (!modalOverlay) return;

  const openModal = () => {
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    const modalContent = modalOverlay.querySelector('.modal-content');
    if (modalContent && typeof gsap !== 'undefined') {
      gsap.fromTo(modalContent, 
        { scale: 0.8, opacity: 0, y: 30 },
        { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: 'back.out(1.4)' }
      );
    }
  };

  const closeModal = () => {
    const modalContent = modalOverlay.querySelector('.modal-content');
    if (modalContent && typeof gsap !== 'undefined') {
      gsap.to(modalContent, {
        scale: 0.85,
        opacity: 0,
        y: 20,
        duration: 0.25,
        ease: 'power2.in',
        onComplete: () => {
          modalOverlay.classList.remove('active');
          document.body.style.overflow = '';
          if (successState) successState.classList.remove('active');
          if (quoteForm) {
            quoteForm.style.display = 'flex';
            quoteForm.reset();
          }
        }
      });
    } else {
      modalOverlay.classList.remove('active');
      document.body.style.overflow = '';
      if (successState) successState.classList.remove('active');
      if (quoteForm) {
        quoteForm.style.display = 'flex';
        quoteForm.reset();
      }
    }
  };

  triggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });

  // Handle Form Submission
  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      quoteForm.style.display = 'none';
      if (successState) {
        successState.classList.add('active');
        if (typeof gsap !== 'undefined') {
          gsap.fromTo(successState, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.5)' });
        }
      }
    });
  }
}

/* ==========================================================================
   14. SPOTLIGHT MOUSE-FOLLOWING EFFECT
   ========================================================================== */
function initSpotlightEffect() {
  const spotlightCards = document.querySelectorAll('.spotlight-card');

  spotlightCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}
