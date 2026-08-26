/* =============================================================================
   SPECIALTY AUTO DETAILING — script.js
   Rebrand of the premium detailing template. Edit ONLY the CONFIG object below;
   colors live in the :root theme blocks in styles.css (this site uses "emerald").
   ============================================================================= */

const CONFIG = {
  "businessName": "Specialty Auto Detailing",
  "shortName": "Specialty",
  "tagline": "Premium mobile detailing in St. Petersburg",
  "theme": "emerald",
  "phone": "(727) 232-4933",
  "email": "hello@specialtyautodetailing.com",
  "city": "St. Petersburg, FL",
  "serviceArea": "St. Petersburg · Gulfport · Pinellas Park · Seminole · Clearwater",
  "hours": "Mon–Sat · 8am–6pm",
  "rating": 4.8,
  "reviewCount": 83,
  "booking": {
    "formspree": ""
  },
  "hero": {
    "kicker": "Mobile detailing · St. Petersburg",
    "headline": "St. Petersburg's trusted name in mobile detailing.",
    "subtext": "From deep interior cleans to ceramic coating, Specialty Auto Detailing delivers a showroom finish across St. Petersburg and the surrounding bay — right in your driveway.",
    "bookLabel": "Book Now",
    "image": "assets/gallery-3.jpg"
  },
  "value": [
    {
      "text": "We don't just clean cars."
    },
    {
      "text": "We restore that",
      "style": "muted"
    },
    {
      "text": "first-drive feeling —",
      "style": "accent"
    },
    {
      "text": "paint that glows,"
    },
    {
      "text": "interiors that feel brand new.",
      "style": "muted"
    }
  ],
  "services": [
    {
      "name": "Interior Deep Clean",
      "icon": "interior",
      "priceFrom": 149,
      "blurb": "Deep steam extraction on seats and carpets, plus sanitized high-touch surfaces — every inch renewed."
    },
    {
      "name": "Exterior & Paint Correction",
      "icon": "exterior",
      "priceFrom": 249,
      "blurb": "Stage-by-stage polishing that lifts swirls, scuffs and oxidation into a deep, wet-look shine."
    },
    {
      "name": "Ceramic Coating",
      "icon": "ceramic",
      "priceFrom": 699,
      "blurb": "A durable 9H nano-ceramic layer that repels water and locks in gloss for years."
    },
    {
      "name": "Paint Protection Film",
      "icon": "ppf",
      "priceFrom": 899,
      "blurb": "Invisible, self-healing film that shields your paint from chips, scratches and road debris."
    },
    {
      "name": "Headlight Restoration",
      "icon": "headlight",
      "priceFrom": 89,
      "blurb": "We clear the fog and yellowing to restore bright, crystal-clear, safer headlights."
    },
    {
      "name": "Mobile — We Come To You",
      "icon": "mobile",
      "priceFrom": 129,
      "blurb": "A complete detailing studio that comes to your driveway or office — zero hassle for you."
    }
  ],
  "beforeAfter": {
    "before": "assets/before.jpg",
    "after": "assets/after.jpg",
    "beforeLabel": "Before",
    "afterLabel": "After",
    "text": "Drag the slider to reveal what a full detail really does. Same car, same lighting — just hours of obsessive work in between."
  },
  "stats": [
    {
      "value": 2000,
      "suffix": "+",
      "label": "Cars detailed"
    },
    {
      "count": "reviews",
      "suffix": "",
      "label": "Five-star reviews"
    },
    {
      "value": 5,
      "suffix": "+",
      "label": "Years in business"
    },
    {
      "value": 100,
      "suffix": "%",
      "label": "Satisfaction guaranteed"
    }
  ],
  "badges": [
    {
      "text": "Fully Insured",
      "icon": "shield"
    },
    {
      "text": "Satisfaction Guarantee",
      "icon": "check"
    },
    {
      "text": "We Come To You",
      "icon": "mobile"
    }
  ],
  "gallery": [
    {
      "src": "assets/gallery-6.jpg",
      "alt": "Silver performance car detailed at sunset"
    },
    {
      "src": "assets/gallery-1.jpg",
      "alt": "Black sports car detailed at golden hour"
    },
    {
      "src": "assets/gallery-2.jpg",
      "alt": "White supercar with a flawless glossy finish"
    },
    {
      "src": "assets/gallery-3.jpg",
      "alt": "Blue coupe freshly polished and coated"
    },
    {
      "src": "assets/gallery-4.jpg",
      "alt": "Red sports car gleaming in a showroom"
    },
    {
      "src": "assets/gallery-5.jpg",
      "alt": "Yellow sports car with mirror-deep paint"
    }
  ],
  "plans": [
    {
      "name": "Express Refresh",
      "price": 99,
      "desc": "A quick, detailed refresh to get your car looking sharp again.",
      "highlighted": false,
      "features": [
        "Hand wash & hand dry",
        "Wheels & tires cleaned + dressed",
        "Windows in & out",
        "Full interior vacuum",
        "Dash & console wipe-down",
        "Approx. 90 minutes"
      ]
    },
    {
      "name": "Full Detail",
      "price": 229,
      "desc": "The complete inside-and-out detail our regulars swear by.",
      "highlighted": true,
      "features": [
        "Everything in Express",
        "Clay-bar decontamination",
        "One-step machine polish",
        "Interior steam & shampoo",
        "Leather clean & condition",
        "Tire shine + trim restoration",
        "Approx. half a day"
      ]
    },
    {
      "name": "Showroom / Ceramic",
      "price": 699,
      "desc": "Maximum protection and a showroom gloss that holds up for years.",
      "highlighted": false,
      "features": [
        "Everything in Full Detail",
        "Multi-stage paint correction",
        "9H ceramic coating (3-year)",
        "Hydrophobic glass coating",
        "Wheel-face ceramic coating",
        "A full day of perfection"
      ]
    }
  ],
  "process": [
    {
      "title": "Book online or call",
      "text": "Grab a slot in 60 seconds, or call and we'll handle the rest."
    },
    {
      "title": "We come to you",
      "text": "Our mobile studio arrives with its own water and power."
    },
    {
      "title": "We detail to perfection",
      "text": "A meticulous multi-stage process with premium products."
    },
    {
      "title": "Drive away amazed",
      "text": "A final walkaround, then enjoy that just-detailed feeling."
    }
  ],
  "testimonials": [
    {
      "name": "Nina F.",
      "stars": 5,
      "quote": "Patient and courteous, explained the process in detail, and never tried to upsell — I've had several compliments since."
    },
    {
      "name": "Omar H.",
      "stars": 5,
      "quote": "Paint correction and ceramic coating on my Ram brought it back to a factory-new finish."
    },
    {
      "name": "Grace P.",
      "stars": 5,
      "quote": "Professional and efficient — quick to respond and accommodating to my schedule."
    }
  ],
  "nav": [
    {
      "label": "Services",
      "href": "#services"
    },
    {
      "label": "Results",
      "href": "#results"
    },
    {
      "label": "Gallery",
      "href": "#gallery"
    },
    {
      "label": "Pricing",
      "href": "#pricing"
    },
    {
      "label": "Reviews",
      "href": "#reviews"
    },
    {
      "label": "Contact",
      "href": "#contact"
    }
  ],
  "social": [
    {
      "label": "Instagram",
      "href": "#",
      "icon": "instagram"
    },
    {
      "label": "Facebook",
      "href": "#",
      "icon": "facebook"
    },
    {
      "label": "TikTok",
      "href": "#",
      "icon": "tiktok"
    },
    {
      "label": "Google",
      "href": "#",
      "icon": "google"
    }
  ]
};

/* ============================================================================
   Below this line is the engine that renders CONFIG and powers the interactions.
   You normally do NOT need to edit anything below to rebrand.
   ========================================================================== */

/* ---------------------------------------------------------------- ICONS  */
const STROKE = 'fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
const ICONS = {
  interior:  `<path d="M7 21v-4M7 17c0-7 1.3-10 4.4-10 2 0 3.6 1.6 3.6 3.7V17M7 17h8M18 21v-6.4A2.5 2.5 0 0 0 15.5 12"/>`,
  exterior:  `<path d="M3 13l1.9-4.6A3 3 0 0 1 7.7 6.5h8.6a3 3 0 0 1 2.8 1.9L21 13M3 13h18M4 13v4h2M20 13v4h-2M6.5 17a1.5 1.5 0 1 0 3 0M14.5 17a1.5 1.5 0 1 0 3 0"/>`,
  ceramic:   `<path d="M12 3l7 3v5c0 4.6-3 7.7-7 9-4-1.3-7-4.4-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/>`,
  ppf:       `<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>`,
  headlight: `<circle cx="12" cy="12" r="3.6"/><path d="M12 3.5v2M12 18.5v2M4.7 12h-1.2M20.5 12h-1.2M6.3 6.3l.9.9M16.8 16.8l.9.9M17.7 6.3l-.9.9M7.2 16.8l-.9.9"/>`,
  mobile:    `<path d="M3 7.5h10.5v8H3zM13.5 10h3.7l3.3 3.3v2.2h-7z"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17.5" cy="17.5" r="1.6"/>`,
  check:     `<path d="M20 6.5L9.2 17.3l-5-5"/>`,
  phone:     `<path d="M6.4 3.6l2.1 4-1.7 1.7a12.5 12.5 0 0 0 5.9 5.9l1.7-1.7 4 2.1-.5 3.1a2 2 0 0 1-2.2 1.7A16.5 16.5 0 0 1 2.1 6.9 2 2 0 0 1 3.8 4.7z"/>`,
  mail:      `<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7l8 5.5L20 7"/>`,
  clock:     `<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/>`,
  pin:       `<path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>`,
  arrowDown: `<path d="M12 5v14M6 13l6 6 6-6"/>`,
  arrowLeft: `<path d="M15 6l-6 6 6 6"/>`,
  arrowRight:`<path d="M9 6l6 6-6 6"/>`,
  close:     `<path d="M6 6l12 12M18 6L6 18"/>`,
  drag:      `<path d="M9 7L5 12l4 5M15 7l4 5-4 5M12 3v18"/>`,
  shield:    `<path d="M12 3l7 3v5c0 4.6-3 7.7-7 9-4-1.3-7-4.4-7-9V6l7-3z"/>`,
  spark:     `<path d="M12 3.2l1.7 5.1L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7z"/>`
};
const ICONS_FILL = {
  star:      `<path d="M12 2.4l2.9 6 6.5.8-4.8 4.5 1.2 6.5L12 17.1 6 20.7l1.2-6.5L2.4 9.2l6.5-.8z"/>`,
  instagram: `<path d="M12 2.2c-2.7 0-3 0-4.1.06-1 .05-1.8.24-2.4.5a4.8 4.8 0 0 0-1.8 1.2 4.8 4.8 0 0 0-1.2 1.8c-.26.6-.45 1.3-.5 2.4C1.9 9.3 1.9 9.6 1.9 12s0 2.7.06 3.8c.05 1 .24 1.8.5 2.4a4.8 4.8 0 0 0 1.2 1.8 4.8 4.8 0 0 0 1.8 1.2c.6.26 1.3.45 2.4.5 1.1.06 1.4.06 4.1.06s3 0 4.1-.06c1-.05 1.8-.24 2.4-.5a5.1 5.1 0 0 0 3-3c.26-.6.45-1.3.5-2.4.06-1.1.06-1.4.06-3.8s0-2.7-.06-3.8c-.05-1-.24-1.8-.5-2.4a4.8 4.8 0 0 0-1.2-1.8 4.8 4.8 0 0 0-1.8-1.2c-.6-.26-1.3-.45-2.4-.5C15 2.2 14.7 2.2 12 2.2zm0 1.8c2.6 0 3 0 4 .06.9.04 1.4.2 1.8.34.44.17.76.38 1.1.72.34.34.55.66.72 1.1.14.4.3.9.34 1.8.06 1 .06 1.4.06 4s0 3-.06 4c-.04.9-.2 1.4-.34 1.8a3 3 0 0 1-.72 1.1 3 3 0 0 1-1.1.72c-.4.14-.9.3-1.8.34-1 .06-1.4.06-4 .06s-3 0-4-.06c-.9-.04-1.4-.2-1.8-.34a3 3 0 0 1-1.1-.72 3 3 0 0 1-.72-1.1c-.14-.4-.3-.9-.34-1.8-.06-1-.06-1.4-.06-4s0-3 .06-4c.04-.9.2-1.4.34-1.8a3 3 0 0 1 .72-1.1 3 3 0 0 1 1.1-.72c.4-.14.9-.3 1.8-.34 1-.06 1.4-.06 4-.06zm0 3.06A4.94 4.94 0 1 0 12 17a4.94 4.94 0 0 0 0-9.88zm0 8.14A3.2 3.2 0 1 1 12 8.8a3.2 3.2 0 0 1 0 6.4zm6.3-8.34a1.15 1.15 0 1 1-2.3 0 1.15 1.15 0 0 1 2.3 0z"/>`,
  facebook:  `<path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.45 2.9h-2.35v7A10 10 0 0 0 22 12z"/>`,
  tiktok:    `<path d="M16.5 3h-2.9v13.1a2.4 2.4 0 1 1-2.4-2.4c.24 0 .48.04.7.1v-3a5.4 5.4 0 1 0 4.7 5.35V9.3a6.4 6.4 0 0 0 3.9 1.32V7.7a3.5 3.5 0 0 1-3.9-3.5V3z"/>`,
  google:    `<path d="M21.6 12.2c0-.7-.06-1.4-.18-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.24C20.5 17.7 21.6 15.2 21.6 12.2z"/><path d="M12 22c2.7 0 5-.9 6.64-2.44l-3.24-2.5c-.9.6-2.05.96-3.4.96-2.62 0-4.84-1.77-5.63-4.15H3v2.6A10 10 0 0 0 12 22z"/><path d="M6.37 13.87a6 6 0 0 1 0-3.74V7.53H3a10 10 0 0 0 0 8.94z"/><path d="M12 5.98c1.47 0 2.8.5 3.84 1.5l2.88-2.88A9.6 9.6 0 0 0 12 2a10 10 0 0 0-9 5.53l3.37 2.6C7.16 7.75 9.38 5.98 12 5.98z"/>`
};
function icon(name)     { return ICONS[name] ? `<svg viewBox="0 0 24 24" ${STROKE} aria-hidden="true">${ICONS[name]}</svg>` : ''; }
function iconFill(name) { return ICONS_FILL[name] ? `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${ICONS_FILL[name]}</svg>` : ''; }

/* -------------------------------------------------------------- HELPERS  */
const $  = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
const REDUCED = document.documentElement.classList.contains('reduced');
const money = n => '$' + Number(n).toLocaleString('en-US');
const stars = n => Array.from({ length: n }, () => iconFill('star')).join('');
function telHref(phone) {
  const d = String(phone).replace(/\D/g, '');
  if (d.length === 10) return 'tel:+1' + d;
  if (d.length === 11 && d[0] === '1') return 'tel:+' + d;
  return 'tel:+' + d;
}
function safe(label, fn) { try { fn(); } catch (e) { console.warn('[Apex] ' + label + ' failed:', e); } }
function setText(id, text) { const el = document.getElementById(id); if (el) el.textContent = text; }

/* -------------------------------------------------------------- RENDER  */
function render() {
  document.documentElement.setAttribute('data-theme', CONFIG.theme || 'midnight');

  // Inline icons for any static [data-ico] placeholders in the HTML
  safe('icons', () => $$('[data-ico]').forEach(el => { el.innerHTML = icon(el.getAttribute('data-ico')); }));

  // Brand / titles
  safe('brand', () => {
    setText('brandName', CONFIG.shortName || CONFIG.businessName);
    setText('footerBrand', CONFIG.businessName);
    setText('footerTagline', CONFIG.tagline + '. Serving ' + CONFIG.serviceArea + '.');
    setText('footerCopy', '© ' + new Date().getFullYear() + ' ' + CONFIG.businessName);
    document.title = CONFIG.businessName + ' — ' + CONFIG.tagline;
  });

  // Navigation (desktop + footer share simple links; mobile gets a designed menu)
  safe('nav', () => {
    const links = CONFIG.nav.map(n => `<li><a class="ulink" href="${n.href}">${n.label}</a></li>`).join('');
    $('#navLinks').innerHTML = links;
    $('#footerLinks').innerHTML = links;
    $('#navLinksMobile').innerHTML = CONFIG.nav.map((n, i) => `
      <li style="--li:${i}">
        <a href="${n.href}">
          <span class="mnum">${String(i + 1).padStart(2, '0')}</span>
          <span class="mlabel">${n.label}</span>
          <span class="marrow">${icon('arrowRight')}</span>
        </a>
      </li>`).join('');
  });

  // Mobile menu footer: contact + social
  safe('mobileExtras', () => {
    $('#mobileMeta').innerHTML =
      `<a href="${telHref(CONFIG.phone)}">${CONFIG.phone}</a>` +
      `<a href="mailto:${CONFIG.email}">${CONFIG.email}</a>` +
      `<span>${CONFIG.serviceArea}</span>` +
      `<span>${CONFIG.hours}</span>`;
    $('#mobileSocial').innerHTML = CONFIG.social.map(s =>
      `<a href="${s.href}" aria-label="${s.label}"${s.href === '#' ? '' : ' target="_blank" rel="noopener"'}>${iconFill(s.icon)}</a>`).join('');
  });

  // Phone / call buttons everywhere
  safe('phone', () => {
    const href = telHref(CONFIG.phone);
    ['navCall', 'navCallMobile', 'heroCall', 'callbarBtn'].forEach(id => { const el = document.getElementById(id); if (el) el.href = href; });
    setText('heroCallText', 'Call ' + CONFIG.phone);
    const fp = $('#footerPhone'); if (fp) { fp.href = href; fp.textContent = CONFIG.phone; }
    const fe = $('#footerEmail'); if (fe) { fe.href = 'mailto:' + CONFIG.email; fe.textContent = CONFIG.email; }
    setText('footerArea', CONFIG.serviceArea);
    setText('footerHours', CONFIG.hours);
  });

  // Hero
  safe('hero', () => {
    setText('heroKicker', CONFIG.hero.kicker);
    setText('heroHeadline', CONFIG.hero.headline);
    setText('heroSub', CONFIG.hero.subtext);
    $('#heroStars').innerHTML = stars(5);
    setText('heroTrust', `${CONFIG.rating} · ${CONFIG.reviewCount} 5-star reviews · Serving ${CONFIG.city}`);
    $('#heroBook').querySelector('span:last-child').textContent = CONFIG.hero.bookLabel;
    const img = $('#heroImg'); if (img && CONFIG.hero.image) img.src = CONFIG.hero.image;
    // Floating glass chips (rating + headline stat)
    const s0 = CONFIG.stats[0] || { value: 2000, suffix: '+', label: 'Cars detailed' };
    const s0val = (s0.count === 'reviews' ? CONFIG.reviewCount : s0.value) || 0;
    $('#heroChip1').innerHTML =
      `<span class="hero__chip__ic">${icon('spark')}</span>` +
      `<span><span class="stars" aria-hidden="true">${stars(5)}</span><b>${CONFIG.rating} rating</b><small>${CONFIG.reviewCount} five-star reviews</small></span>`;
    $('#heroChip2').innerHTML =
      `<span class="hero__chip__ic">${icon('shield')}</span>` +
      `<span><b>${s0val.toLocaleString('en-US')}${s0.suffix || ''}</b><small>${s0.label}</small></span>`;
  });

  // Value statement — split into animated lines
  safe('value', () => {
    $('#valueText').innerHTML = CONFIG.value.map(l => {
      const cls = l.style === 'accent' ? ' value__line--accent' : l.style === 'muted' ? ' value__line--muted' : '';
      return `<span class="value__line${cls}" data-reveal-line><span>${l.text}</span></span>`;
    }).join('');
  });

  // Services
  safe('services', () => {
    $('#servicesGrid').innerHTML = CONFIG.services.map((s, i) => `
      <article class="card-service" data-reveal style="--i:${i % 3}">
        <div class="card-service__icon">${icon(s.icon)}</div>
        <h3>${s.name}</h3>
        <p>${s.blurb}</p>
        <div class="card-service__price"><small>from</small><b>${money(s.priceFrom)}</b></div>
      </article>`).join('');
  });

  // Before / After
  safe('beforeAfter', () => {
    const b = CONFIG.beforeAfter;
    $('#baBefore').src = b.before; $('#baAfter').src = b.after;
    setText('baBeforeLabel', b.beforeLabel); setText('baAfterLabel', b.afterLabel);
    if (b.text) setText('baText', b.text);
  });

  // Stats + badges
  safe('stats', () => {
    $('#statsGrid').innerHTML = CONFIG.stats.map((s, i) => {
      const target = s.count === 'reviews' ? CONFIG.reviewCount : s.value;
      return `<div class="stat" data-reveal style="--i:${i}">
        <div class="stat__num" data-count="${target}" data-suffix="${s.suffix || ''}">0${s.suffix || ''}</div>
        <div class="stat__label">${s.label}</div>
      </div>`;
    }).join('');
    $('#badges').innerHTML = CONFIG.badges.map(b => `<span class="badge" data-reveal>${icon(b.icon)}${b.text}</span>`).join('');
  });

  // Gallery
  safe('gallery', () => {
    $('#galleryGrid').innerHTML = CONFIG.gallery.map((g, i) => `
      <button class="g-item" data-cursor="View" data-index="${i}" aria-label="View photo ${i + 1} full size">
        <img src="${g.src}" alt="${g.alt}" loading="lazy" decoding="async" width="1000" height="1250" />
        <span class="g-item__zoom">${icon('spark')}</span>
      </button>`).join('');
  });

  // Pricing
  safe('pricing', () => {
    $('#pricingGrid').innerHTML = CONFIG.plans.map(p => `
      <div class="plan ${p.highlighted ? 'plan--featured' : ''}" data-reveal>
        ${p.highlighted ? '<span class="plan__tag">Most Popular</span>' : ''}
        <h3 class="plan__name">${p.name}</h3>
        <p class="plan__desc">${p.desc || ''}</p>
        <div class="plan__price"><b>${money(p.price)}</b> <small>starting</small></div>
        <ul class="plan__features">${p.features.map(f => `<li>${icon('check')}<span>${f}</span></li>`).join('')}</ul>
        <a class="btn ${p.highlighted ? 'btn--primary' : 'btn--ghost'} btn--block" href="#contact">Choose ${p.name.split(' ')[0]}</a>
      </div>`).join('');
  });

  // Process
  safe('process', () => {
    $('#processList').innerHTML = CONFIG.process.map((s, i) => `
      <div class="step" data-reveal style="--i:${i}">
        <div class="step__num">${i + 1}</div>
        <span class="step__connector"></span>
        <h3>${s.title}</h3>
        <p>${s.text}</p>
      </div>`).join('');
  });

  // Testimonials (rendered twice for a seamless marquee loop)
  safe('testimonials', () => {
    const card = t => `
      <figure class="quote">
        <div class="quote__stars" aria-label="${t.stars} out of 5 stars">${stars(t.stars)}</div>
        <blockquote class="quote__text">“${t.quote}”</blockquote>
        <figcaption class="quote__author">
          <span class="quote__avatar">${t.name.charAt(0)}</span>
          <span><span class="quote__name">${t.name}</span><span class="quote__meta">Verified customer</span></span>
        </figcaption>
      </figure>`;
    const set = CONFIG.testimonials.map(card).join('');
    $('#marqueeTrack').innerHTML = set + set; // duplicate for infinite scroll
  });

  // Contact list
  safe('contactList', () => {
    const row = (href, ico, label, value) =>
      `<a href="${href}"><span class="ci">${icon(ico)}</span><span class="ct"><small>${label}</small><b>${value}</b></span></a>`;
    const info = (ico, label, value) =>
      `<div><span class="ci">${icon(ico)}</span><span class="ct"><small>${label}</small><b>${value}</b></span></div>`;
    $('#contactList').innerHTML =
      row(telHref(CONFIG.phone), 'phone', 'Call or text', CONFIG.phone) +
      row('mailto:' + CONFIG.email, 'mail', 'Email', CONFIG.email) +
      info('pin', 'Service area', CONFIG.serviceArea) +
      info('clock', 'Hours', CONFIG.hours);
  });

  // Booking form service dropdown
  safe('serviceOptions', () => {
    const sel = $('#f-service');
    const opts = ['<option value="" disabled selected>Select a service…</option>']
      .concat(CONFIG.plans.map(p => `<option>${p.name} package (${money(p.price)}+)</option>`))
      .concat(CONFIG.services.map(s => `<option>${s.name}</option>`))
      .concat('<option>Not sure — help me choose</option>');
    sel.innerHTML = opts.join('');
  });

  // Footer social
  safe('social', () => {
    $('#footerSocial').innerHTML = CONFIG.social.map(s =>
      `<a href="${s.href}" aria-label="${s.label}"${s.href === '#' ? '' : ' target="_blank" rel="noopener"'}>${iconFill(s.icon)}</a>`).join('');
  });

  // SEO: LocalBusiness structured data from CONFIG
  safe('jsonld', () => {
    const ld = {
      "@context": "https://schema.org", "@type": "AutoDetailing",
      name: CONFIG.businessName, telephone: CONFIG.phone, email: CONFIG.email,
      areaServed: CONFIG.serviceArea, address: { "@type": "PostalAddress", addressLocality: CONFIG.city },
      openingHours: CONFIG.hours,
      aggregateRating: { "@type": "AggregateRating", ratingValue: CONFIG.rating, reviewCount: CONFIG.reviewCount }
    };
    const el = document.createElement('script'); el.type = 'application/ld+json';
    el.textContent = JSON.stringify(ld); document.head.appendChild(el);
  });
}

/* --------------------------------------------------------- INTERACTIONS  */

// Reveal-on-scroll (GSAP ScrollTrigger when available, IntersectionObserver fallback)
function initReveals() {
  const els = $$('[data-reveal]');
  const lines = $$('[data-reveal-line]');
  if (REDUCED) { els.forEach(e => e.classList.add('is-in')); lines.forEach(e => e.classList.add('is-in')); return; }

  const reveal = el => el.classList.add('is-in');

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.batch('[data-reveal]', { start: 'top 88%', once: true, onEnter: batch => batch.forEach(reveal) });
    ScrollTrigger.batch('[data-reveal-line]', { start: 'top 90%', once: true, onEnter: batch => batch.forEach(reveal) });
  } else if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(en => { if (en.isIntersecting) { reveal(en.target); obs.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
    els.forEach(e => io.observe(e)); lines.forEach(e => io.observe(e));
  } else {
    els.forEach(reveal); lines.forEach(reveal);
  }
}

// Smooth scrolling with Lenis (desktop / fine-pointer only for best mobile perf)
function initLenis() {
  if (REDUCED || !window.Lenis) return;
  if (!matchMedia('(pointer: fine)').matches) return; // native scroll on touch devices
  const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
  window.__lenis = lenis;
  function raf(t) { lenis.raf(t); requestAnimationFrame(raf); }
  requestAnimationFrame(raf);
  if (window.ScrollTrigger) { lenis.on('scroll', ScrollTrigger.update); }
  // Anchor links → smooth Lenis scroll
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (target) { e.preventDefault(); lenis.scrollTo(target, { offset: -70 }); closeMenu(); }
    });
  });
}

// Hero intro trigger
function initHero() {
  const hero = $('#hero');
  requestAnimationFrame(() => hero && hero.classList.add('is-ready'));
}

// Header state + mobile call bar
function initScrollUI() {
  const header = $('#header'), callbar = $('#callbar');
  let ticking = false;
  function update() {
    const y = window.scrollY || document.documentElement.scrollTop;
    header.classList.toggle('is-scrolled', y > 40);
    if (callbar) callbar.classList.toggle('is-visible', y > window.innerHeight * 0.6);
    ticking = false;
  }
  window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
  window.addEventListener('resize', update); update();
}

// Mobile menu
function closeMenu() {
  const header = $('#header'), t = $('#navToggle');
  if (header && header.classList.contains('nav-open')) {
    header.classList.remove('nav-open'); t.setAttribute('aria-expanded', 'false');
    t.setAttribute('aria-label', 'Open menu'); document.body.style.overflow = '';
  }
}
function initMenu() {
  const header = $('#header'), t = $('#navToggle');
  if (!t) return;
  t.addEventListener('click', () => {
    const open = header.classList.toggle('nav-open');
    t.setAttribute('aria-expanded', String(open));
    t.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) { const first = $('#navPanel a'); if (first) setTimeout(() => first.focus(), 260); }
  });
  $('#navPanel').addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
  window.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
}

// Count-up stats
function initCounters() {
  const nums = $$('[data-count]');
  if (!nums.length) return;
  const run = el => {
    const target = parseInt(el.dataset.count, 10) || 0;
    const suffix = el.dataset.suffix || '';
    if (REDUCED) { el.textContent = target.toLocaleString('en-US') + suffix; return; }
    const dur = 1600, start = performance.now();
    const tick = now => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString('en-US') + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(en => { if (en.isIntersecting) { run(en.target); obs.unobserve(en.target); } });
    }, { threshold: 0.4 });
    nums.forEach(n => io.observe(n));
  } else nums.forEach(run);
}

// Before/After slider (pointer + touch + keyboard)
function initBeforeAfter() {
  const ba = $('#ba'), handle = $('#baHandle');
  if (!ba || !handle) return;
  let pos = 50, dragging = false;
  const set = p => { pos = Math.max(0, Math.min(100, p)); ba.style.setProperty('--pos', pos + '%'); handle.setAttribute('aria-valuenow', Math.round(pos)); };
  const fromX = clientX => { const r = ba.getBoundingClientRect(); set(((clientX - r.left) / r.width) * 100); };
  set(50);

  ba.addEventListener('pointerdown', e => { dragging = true; ba.setPointerCapture(e.pointerId); fromX(e.clientX); });
  ba.addEventListener('pointermove', e => { if (dragging) fromX(e.clientX); });
  const stop = () => { dragging = false; };
  ba.addEventListener('pointerup', stop);
  ba.addEventListener('pointercancel', stop);
  handle.addEventListener('keydown', e => {
    const step = e.shiftKey ? 10 : 4;
    if (e.key === 'ArrowLeft') { set(pos - step); e.preventDefault(); }
    else if (e.key === 'ArrowRight') { set(pos + step); e.preventDefault(); }
    else if (e.key === 'Home') { set(0); e.preventDefault(); }
    else if (e.key === 'End') { set(100); e.preventDefault(); }
  });
}

// Gallery lightbox
function initLightbox() {
  const lb = $('#lightbox'), img = $('#lbImg');
  const items = $$('#galleryGrid .g-item');
  if (!lb || !items.length) return;
  let index = 0, lastFocus = null;
  const show = i => {
    index = (i + CONFIG.gallery.length) % CONFIG.gallery.length;
    const g = CONFIG.gallery[index];
    img.src = g.src; img.alt = g.alt;
  };
  const open = i => { lastFocus = document.activeElement; show(i); lb.classList.add('is-open'); document.body.style.overflow = 'hidden'; $('#lbClose').focus(); };
  const close = () => { lb.classList.remove('is-open'); document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); };
  items.forEach(el => el.addEventListener('click', () => open(parseInt(el.dataset.index, 10))));
  $('#lbClose').addEventListener('click', close);
  $('#lbNext').addEventListener('click', () => show(index + 1));
  $('#lbPrev').addEventListener('click', () => show(index - 1));
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  window.addEventListener('keydown', e => {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') show(index + 1);
    else if (e.key === 'ArrowLeft') show(index - 1);
  });
}

// Booking form → mailto (default) or Formspree POST
function initForm() {
  const form = $('#bookingForm'), note = $('#formNote');
  if (!form) return;
  const endpoint = (CONFIG.booking && CONFIG.booking.formspree || '').trim();
  if (/^https?:\/\//i.test(endpoint)) {
    form.action = endpoint; form.method = 'post';
    form.addEventListener('submit', () => { note.textContent = 'Sending your request…'; note.classList.add('ok'); });
    return;
  }
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const d = new FormData(form);
    const body = [
      'New booking request from the website:', '',
      'Name: ' + (d.get('name') || ''),
      'Phone: ' + (d.get('phone') || ''),
      'Vehicle: ' + (d.get('vehicle') || ''),
      'Service: ' + (d.get('service') || ''),
      'Preferred date: ' + (d.get('date') || 'Flexible')
    ].join('\n');
    const url = 'mailto:' + CONFIG.email +
      '?subject=' + encodeURIComponent('Booking request — ' + (d.get('name') || 'New customer')) +
      '&body=' + encodeURIComponent(body);
    window.location.href = url;
    note.textContent = 'Opening your email app to send the request…';
    note.classList.add('ok');
  });
}

// Refined blend-mode cursor: thin ring that morphs into a filled disc over
// interactive elements and shows a contextual label (Drag / View) + magnetic pull.
function initCursor() {
  if (REDUCED || !matchMedia('(pointer: fine)').matches) return;
  const cur = document.createElement('div'); cur.className = 'cursor';
  const lab = document.createElement('span'); lab.className = 'cursor__label';
  cur.appendChild(lab); document.body.appendChild(cur);
  document.body.classList.add('cursor-on');

  const HOVER = 'a, button, input, select, .ba, .ba__handle, [data-magnetic], .g-item';
  let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;

  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
  (function loop() {
    cx += (mx - cx) * 0.2; cy += (my - cy) * 0.2;
    cur.style.left = cx + 'px'; cur.style.top = cy + 'px';
    requestAnimationFrame(loop);
  })();

  addEventListener('pointerover', e => {
    const t = e.target.closest ? e.target.closest('[data-cursor]') : null;
    const h = e.target.closest ? e.target.closest(HOVER) : null;
    if (t) { lab.textContent = t.getAttribute('data-cursor'); cur.classList.add('is-label'); cur.classList.remove('is-hover'); }
    else { cur.classList.remove('is-label'); cur.classList.toggle('is-hover', !!h); }
  });
  addEventListener('pointerdown', () => cur.classList.add('is-down'));
  addEventListener('pointerup', () => cur.classList.remove('is-down'));
  document.addEventListener('mouseleave', () => cur.classList.add('is-hide'));
  document.addEventListener('mouseenter', () => cur.classList.remove('is-hide'));

  // Magnetic pull on tagged elements
  $$('[data-magnetic]').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - (r.left + r.width / 2)) * 0.25}px, ${(e.clientY - (r.top + r.height / 2)) * 0.35}px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
}

// Split-text: wrap each word in a mask so it rises into view, staggered on scroll
function makeWord(text, cls, idx) {
  const w = document.createElement('span'); w.className = 'word'; w.style.setProperty('--wi', idx);
  const inner = document.createElement('span'); inner.className = 'word__in' + (cls ? ' ' + cls : '');
  inner.textContent = text; w.appendChild(inner); return w;
}
function splitWords(el) {
  const frag = document.createDocumentFragment(); let idx = 0;
  Array.from(el.childNodes).forEach(node => {
    const cls = node.nodeType === 1 ? node.getAttribute('class') : null;
    (node.textContent || '').split(/(\s+)/).forEach(tok => {
      if (tok === '') return;
      if (/^\s+$/.test(tok)) frag.appendChild(document.createTextNode(' '));
      else frag.appendChild(makeWord(tok, cls, idx++));
    });
  });
  el.innerHTML = ''; el.appendChild(frag);
}
function initSplitText() {
  const hero = document.getElementById('heroHeadline');
  const els = $$('.section__title'); if (hero) els.push(hero);
  els.forEach(el => { el.setAttribute('data-split', ''); splitWords(el); el.removeAttribute('data-reveal'); el.removeAttribute('data-hero'); });
  if (REDUCED) { els.forEach(el => el.classList.add('is-in')); return; }
  if (hero) requestAnimationFrame(() => hero.classList.add('is-in'));
  const scrollEls = els.filter(el => el !== hero);
  const reveal = el => el.classList.add('is-in');
  if (window.gsap && window.ScrollTrigger) {
    ScrollTrigger.batch(scrollEls, { start: 'top 86%', once: true, onEnter: b => b.forEach(reveal) });
  } else if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((ents, o) => ents.forEach(en => { if (en.isIntersecting) { reveal(en.target); o.unobserve(en.target); } }), { rootMargin: '0px 0px -12% 0px', threshold: 0.1 });
    scrollEls.forEach(el => io.observe(el));
  } else scrollEls.forEach(reveal);
}

// Image reveal: clip-path wipe + inner scale as each image scrolls into view
function initImageReveals() {
  if (REDUCED) return;
  const items = $$('.g-item'); const ba = document.getElementById('ba');
  items.forEach(it => it.removeAttribute('data-reveal'));
  if (ba) ba.removeAttribute('data-reveal');

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    items.forEach(it => { const img = it.querySelector('img'); gsap.set(it, { clipPath: 'inset(0 0 100% 0)' }); if (img) gsap.set(img, { scale: 1.28 }); });
    ScrollTrigger.batch('.g-item', { start: 'top 88%', once: true, onEnter: b => b.forEach((it, i) => {
      const img = it.querySelector('img');
      gsap.to(it, { clipPath: 'inset(0 0 0% 0)', duration: 1, ease: 'power3.out', delay: i * 0.08 });
      if (img) gsap.to(img, { scale: 1, duration: 1.25, ease: 'power3.out', delay: i * 0.08, clearProps: 'transform' });
    }) });
    if (ba) {
      gsap.set(ba, { clipPath: 'inset(0 100% 0 0)' });
      ScrollTrigger.create({ trigger: ba, start: 'top 82%', once: true, onEnter: () => gsap.to(ba, { clipPath: 'inset(0 0% 0 0)', duration: 1.1, ease: 'power3.out', clearProps: 'clipPath' }) });
    }
  } else if ('IntersectionObserver' in window) {
    items.forEach(it => it.classList.add('img-reveal'));
    if (ba) ba.classList.add('img-reveal-h');
    const io = new IntersectionObserver((ents, o) => ents.forEach(en => {
      if (!en.isIntersecting) return;
      const t = en.target; t.classList.add('is-in');
      const target = t.querySelector('img') || t;
      target.addEventListener('animationend', () => t.classList.remove('img-reveal', 'img-reveal-h'), { once: true });
      o.unobserve(t);
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.15 });
    items.forEach(it => io.observe(it)); if (ba) io.observe(ba);
  }
}

// 21st.dev-style ambient decor: aurora glows + grid texture
function initDecor() {
  const aurora = '<div class="aurora" aria-hidden="true"><span></span><span></span></div>';
  ['value', 'pricing', 'contact'].forEach(id => {
    const s = document.getElementById(id);
    if (s) s.insertAdjacentHTML('afterbegin', aurora);
  });
  const why = document.getElementById('why');
  if (why) why.classList.add('bg-grid');
}

// 21st.dev-style spotlight glow that tracks the cursor across cards
function initSpotlight() {
  if (REDUCED || !matchMedia('(pointer: fine)').matches) return;
  $$('.card-service, .plan').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });
}

/* ------------------------------------------------------------------ BOOT  */
function boot() {
  render();          // build the page from CONFIG (each section is fault-isolated)
  safe('decor', initDecor);
  safe('spotlight', initSpotlight);
  safe('splitText', initSplitText);
  safe('imageReveals', initImageReveals);
  safe('reveals', initReveals);
  safe('lenis', initLenis);
  safe('hero', initHero);
  safe('scrollUI', initScrollUI);
  safe('menu', initMenu);
  safe('counters', initCounters);
  safe('beforeAfter', initBeforeAfter);
  safe('lightbox', initLightbox);
  safe('form', initForm);
  safe('cursor', initCursor);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
