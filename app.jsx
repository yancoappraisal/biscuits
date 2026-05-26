/* =========================================================
   Biscuits Technology — main React app
   ========================================================= */

const { useState, useEffect, useRef, useCallback } = React;

/* ---------- Tiny helpers ---------- */
const cls = (...a) => a.filter(Boolean).join(" ");

const Icon = {
  Arrow: (p) => (
    <svg viewBox="0 0 16 16" fill="none" {...p}>
      <path d="M3 8h10m0 0L9 4m4 4l-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square"/>
    </svg>
  ),
  Mail: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <rect x="3" y="5" width="18" height="14" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M3 7l9 6 9-6" stroke="currentColor" strokeWidth="1.4"/>
    </svg>
  ),
  Clock: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  Globe: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18" stroke="currentColor" strokeWidth="1.4"/>
    </svg>
  ),
  Android: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M5 17v-5a7 7 0 0 1 14 0v5H5z" stroke="currentColor" strokeWidth="1.4"/>
      <circle cx="9" cy="13" r="0.8" fill="currentColor"/>
      <circle cx="15" cy="13" r="0.8" fill="currentColor"/>
      <path d="M7 7l-2-3M17 7l2-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      <path d="M3 17v3M21 17v3M9 19v3M15 19v3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  Hammer: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M14 4l6 6-2 2-6-6 2-2zM12 8l-9 9 2 2 9-9" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
    </svg>
  ),
  Shield: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6l8-3z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
      <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Sparkles: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M12 3v6M12 15v6M3 12h6M15 12h6M6 6l3 3M15 15l3 3M18 6l-3 3M6 18l3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  Code: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Dice: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M12 2l9 5.5v9L12 22l-9-5.5v-9L12 2z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
      <path d="M12 2v20M3 7.5l9 5 9-5" stroke="currentColor" strokeWidth="1.4"/>
    </svg>
  ),
  Chart: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M4 19V5M4 19h16M8 15v-4M12 15V9M16 15v-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square"/>
    </svg>
  ),
  Compass: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M15 9l-2 6-4 0 2-6 4 0z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
    </svg>
  ),
};

/* =========================================================
   Animated SVG circuit overlay (hero background)
   ========================================================= */
function HeroCircuits() {
  return (
    <svg className="hero__circuits" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="cgTeal" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#5BB594" stopOpacity="0.0"/>
          <stop offset="50%" stopColor="#5BB594" stopOpacity="0.6"/>
          <stop offset="100%" stopColor="#5BB594" stopOpacity="0.0"/>
        </linearGradient>
        <linearGradient id="cgGold" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#C9A961" stopOpacity="0"/>
          <stop offset="50%" stopColor="#C9A961" stopOpacity="0.5"/>
          <stop offset="100%" stopColor="#C9A961" stopOpacity="0"/>
        </linearGradient>
      </defs>
      {/* Long curved trace from top-left */}
      <path className="circuit-path" d="M-50 180 L 360 180 L 420 240 L 700 240 L 760 300 L 1050 300"
            stroke="url(#cgTeal)" strokeWidth="1.2" fill="none"/>
      <path className="circuit-path delay-1" d="M-50 880 L 220 880 L 280 820 L 540 820 L 600 760 L 1100 760"
            stroke="url(#cgTeal)" strokeWidth="1.2" fill="none"/>
      <path className="circuit-path delay-2" d="M1970 420 L 1600 420 L 1540 480 L 1280 480 L 1220 540 L 900 540"
            stroke="url(#cgGold)" strokeWidth="1" fill="none"/>
      <path className="circuit-path delay-3" d="M1970 980 L 1700 980 L 1640 920 L 1380 920 L 1320 860 L 1080 860"
            stroke="url(#cgTeal)" strokeWidth="1.2" fill="none"/>
      <path className="circuit-path delay-2" d="M960 -20 L 960 120 L 1020 180 L 1020 320"
            stroke="url(#cgGold)" strokeWidth="1" fill="none"/>

      {/* Nodes */}
      <g fill="#5BB594">
        <circle className="circuit-node" cx="420" cy="240" r="3"/>
        <circle className="circuit-node" cx="760" cy="300" r="3" style={{animationDelay: '.4s'}}/>
        <circle className="circuit-node" cx="280" cy="820" r="3" style={{animationDelay: '.8s'}}/>
        <circle className="circuit-node" cx="600" cy="760" r="3" style={{animationDelay: '1.2s'}}/>
      </g>
      <g fill="#C9A961">
        <circle className="circuit-node" cx="1540" cy="480" r="2.5" style={{animationDelay: '.6s'}}/>
        <circle className="circuit-node" cx="1220" cy="540" r="2.5" style={{animationDelay: '1s'}}/>
        <circle className="circuit-node" cx="1020" cy="180" r="2.5" style={{animationDelay: '1.4s'}}/>
        <circle className="circuit-node" cx="1640" cy="920" r="2.5" style={{animationDelay: '.2s'}}/>
      </g>
    </svg>
  );
}

/* =========================================================
   D20 icon (clickable, rollable)
   ========================================================= */
function D20({ rolling, value, onClick }) {
  return (
    <div className={cls("d20", rolling && "rolling")} onClick={onClick} title="Roll a d20">
      <svg viewBox="0 0 100 100">
        <defs>
          <linearGradient id="d20-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#1A2330"/>
            <stop offset="100%" stopColor="#0A0F14"/>
          </linearGradient>
          <filter id="d20-glow"><feGaussianBlur stdDeviation="2"/></filter>
        </defs>
        {/* d20 outline (icosahedron projection) */}
        <g stroke="#C9A961" strokeWidth="1.5" strokeLinejoin="round" fill="url(#d20-fill)">
          <polygon points="50,6 92,32 92,74 50,94 8,74 8,32" />
          <polygon points="50,6 92,32 50,42" />
          <polygon points="50,6 8,32 50,42" />
          <polygon points="92,32 92,74 50,42" />
          <polygon points="8,32 8,74 50,42" />
          <polygon points="92,74 50,94 50,42" />
          <polygon points="8,74 50,94 50,42" />
        </g>
        <text x="50" y="58" textAnchor="middle" fontFamily="Chakra Petch, sans-serif" fontWeight="700" fontSize="22" fill="#E8C77A">
          {value}
        </text>
      </svg>
    </div>
  );
}

/* =========================================================
   Nav
   ========================================================= */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <nav className={cls("nav", scrolled && "is-scrolled")}>
      <div className="container nav__inner">
        <a className="nav__brand" href="#top">
          <div className="nav__brand-mark"></div>
          <div className="nav__brand-text">
            <div>BISCUITS</div>
            <span>TECHNOLOGY, LLC</span>
          </div>
        </a>
        <ul className="nav__links">
          <li><a href="#apps">Apps</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <div className="nav__cta">
          <a className="btn btn--ghost" href="#contact">
            Start a Project
            <Icon.Arrow className="arrow" />
          </a>
        </div>
      </div>
    </nav>
  );
}

/* =========================================================
   Hero
   ========================================================= */
function Hero({ onRoll, d20Value, rolling, tagline }) {
  const stageRef = useRef(null);
  const imgRef = useRef(null);

  // Mouse parallax for the cat
  useEffect(() => {
    const stage = stageRef.current;
    const img = imgRef.current;
    if (!stage || !img) return;
    const onMove = (e) => {
      const r = stage.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = (e.clientX - cx) / r.width;
      const dy = (e.clientY - cy) / r.height;
      img.style.transform = `translate3d(${dx * -18}px, ${dy * -14}px, 0) rotate(${dx * 1.4}deg)`;
    };
    const onLeave = () => { img.style.transform = ""; };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <header className="hero" id="top">
      <div className="hero__bg"></div>
      <div className="hero__grid-bg"></div>
      <HeroCircuits />

      <div className="container hero__inner">
        <div className="hero__l">
          <div className="hero__eyebrow eyebrow">Boutique Android Studio</div>
          <h1 className="hero__title h-display">
            <span className="hero__title-line"><span>Where finance</span></span>
            <span className="hero__title-line"><span>meets <i className="gold">fantasy</i>.</span></span>
          </h1>
          <p className="hero__lede lede">
            {tagline || "Biscuits Technology builds polished native Android apps — for the spreadsheets you sweat over and the campaigns you live for. Two crafts, one studio."}
          </p>
          <div className="hero__cta">
            <a className="btn" href="#contact">
              Hire The Studio
              <Icon.Arrow className="arrow" />
            </a>
            <a className="btn btn--ghost" href="#apps">
              See Our Apps
              <Icon.Arrow className="arrow" />
            </a>
          </div>
          <div className="hero__stats">
            <div>
              <div className="stat__num"><span className="accent">2</span> Native Apps</div>
              <div className="stat__label">In Active Development</div>
            </div>
            <div>
              <div className="stat__num">Android <span className="accent">First</span></div>
              <div className="stat__label">Kotlin · Jetpack</div>
            </div>
            <div>
              <div className="stat__num"><span className="accent">∞</span> Crit Rolls</div>
              <div className="stat__label">Probably Loaded</div>
            </div>
          </div>
        </div>

        <div className="hero__visual" ref={stageRef}>
          <div className="cat-stage">
            <div className="cat-halo"></div>
            <div className="cat-ring-2"></div>
            <div className="cat-ring"></div>
            <div className="cat-img" ref={imgRef}></div>
            <D20 rolling={rolling} value={d20Value} onClick={onRoll} />
            <div className="floating-tag tag-1">SYS · Online</div>
            <div className="floating-tag tag-2">Lvl 20 · CR ∞</div>
          </div>
        </div>
      </div>
    </header>
  );
}

/* =========================================================
   Products (apps)
   ========================================================= */
function PhoneDnD() {
  return (
    <div className="phone">
      <div className="phone__screen">
        <div className="dnd-bar"><span>9:24</span><span>◐ ▮▮ ▮</span></div>
        <div className="dnd-char">
          <div className="dnd-char__name">Mirabel Thornweave</div>
          <div className="dnd-char__class">Half-Elf · Rogue · Lvl 7</div>
        </div>
        <div className="dnd-stats">
          {[
            ["STR", 10, "+0"],
            ["DEX", 18, "+4"],
            ["CON", 14, "+2"],
            ["INT", 13, "+1"],
            ["WIS", 12, "+1"],
            ["CHA", 16, "+3"],
          ].map(([l, v, m]) => (
            <div key={l} className="dnd-stat">
              <div className="dnd-stat__lbl">{l}</div>
              <div className="dnd-stat__val">{v}</div>
              <div className="dnd-stat__mod">{m}</div>
            </div>
          ))}
        </div>
        <div className="dnd-hp">
          <div className="dnd-hp__lbl"><span>HIT POINTS</span><span className="v">42 / 54</span></div>
          <div className="dnd-hp__bar"></div>
        </div>
        <div className="dnd-roll">
          <div>
            <div className="dnd-roll__lbl">Sneak Attack</div>
            <div style={{fontSize: 10, color: 'var(--ink-dim)', fontFamily:'var(--f-mono)', marginTop:2}}>1d20 + 7 · adv</div>
          </div>
          <div className="dnd-roll__val">19</div>
        </div>
        <div className="dnd-tabs">
          <span className="active">CHAR</span>
          <span>SPELLS</span>
          <span>DICE</span>
          <span>NOTES</span>
        </div>
      </div>
    </div>
  );
}

function Products() {
  // Card mouse-glow effect
  const onCardMove = (e) => {
    const card = e.currentTarget;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section className="section products" id="apps" data-screen-label="Apps">
      <div className="container">
        <div className="section__head reveal">
          <div className="section__head-l">
            <div className="eyebrow">Native Applications</div>
            <h2 className="h-section">Two apps.<br/>Both crafted with care.</h2>
            <p className="lede">Our flagship products on Google Play — one for the realm of receipts, one for the realm of rangers. Built native in Kotlin with Jetpack Compose.</p>
          </div>
          <div className="section__index">01 / Products</div>
        </div>

        <div className="products__grid">
          <article className="app-card reveal d-1" onMouseMove={onCardMove}>
            <span className="app-card__corner tl"></span>
            <span className="app-card__corner tr"></span>
            <span className="app-card__corner bl"></span>
            <span className="app-card__corner br"></span>
            <div className="app-card__head">
              <div className="app-card__kind">
                <Icon.Dice style={{display:'inline', width:14, height:14, verticalAlign:'middle', marginRight:6}}/>
                Tabletop · D&amp;D 5e
              </div>
              <div className="app-card__status">In Development</div>
            </div>
            <h3 className="app-card__title">D&amp;D <span className="accent">Character Forge</span></h3>
            <p className="app-card__sub">A full-fledged 5e character builder + companion. Roll stats, manage spells, track HP, and bring the dice with you to every session.</p>
            <div className="app-card__visual">
              <PhoneDnD />
            </div>
            <div className="app-card__feats">
              <span>Full 5e SRD</span>
              <span>Offline-first</span>
              <span>Animated dice</span>
              <span>Spellbook</span>
              <span>Material 3</span>
            </div>
          </article>

          <article className="app-card reveal d-2" onMouseMove={onCardMove}>
            <span className="app-card__corner tl"></span>
            <span className="app-card__corner tr"></span>
            <span className="app-card__corner bl"></span>
            <span className="app-card__corner br"></span>
            <div className="app-card__head">
              <div className="app-card__kind">
                <Icon.Chart style={{display:'inline', width:14, height:14, verticalAlign:'middle', marginRight:6}}/>
                Personal Finance
              </div>
              <div className="app-card__status live">Live · Lite & Premium</div>
            </div>
            <h3 className="app-card__title">Budget <span className="accent">Ledger</span></h3>
            <p className="app-card__sub">A calendar-first spending tracker. Tap any day, log what you spent, and watch the month total adjust in real time. Private, on-device, refreshingly simple.</p>
            <div className="app-card__visual">
              <div className="phone phone--budget">
                <div className="phone__screen phone__screen--img">
                  <img src="assets/budget-ledger.png" alt="Budget Ledger — May calendar view" />
                </div>
              </div>
            </div>
            <div className="app-card__feats">
              <span>Calendar view</span>
              <span>Daily logging</span>
              <span>Multi-ledger</span>
              <span>On-device</span>
              <span>Free · Lite (ad-supported)</span>
              <span>Premium · Ad-free</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   Marquee strip
   ========================================================= */
function Strip() {
  const words = ["Kotlin", "Jetpack Compose", "Material 3", "Room", "Coroutines", "Hilt"];
  return (
    <div className="strip" aria-hidden="true">
      <div className="strip__inner">
        {[0,1].map(i => (
          <span key={i}>
            {words.map((w, j) => (
              <React.Fragment key={j}>
                <span className={j % 2 ? "accent" : ""}>{w}</span>
              </React.Fragment>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   Services
   ========================================================= */
function Services() {
  const items = [
    {
      ico: <Icon.Android />,
      title: "Native Android Apps",
      body: "Greenfield Kotlin builds, from Play Store launch to long-term maintenance. Compose-first, accessible, and durable."
    },
    {
      ico: <Icon.Code />,
      title: "Architecture & Audit",
      body: "Stuck on a legacy codebase? We diagnose, refactor, and modernize Android projects without breaking what already ships."
    },
    {
      ico: <Icon.Sparkles />,
      title: "UI & Interaction",
      body: "Material 3 done right. Motion, theming, edge-to-edge, and the small details that make an app feel real."
    },
    {
      ico: <Icon.Shield />,
      title: "Offline-First & Sync",
      body: "Room, WorkManager, conflict resolution — apps that work on a plane, on a mountain, and in a dungeon."
    },
    {
      ico: <Icon.Compass />,
      title: "Product & Scoping",
      body: "Cat-sized teams ship faster. We help small founders carve a 12-month roadmap into a shippable MVP."
    },
    {
      ico: <Icon.Hammer />,
      title: "App Support & Help",
      body: "Already using a Biscuits app? Bug reports, feature requests, and tech support land in our inbox — and get answered."
    },
  ];
  return (
    <section className="section services" id="services" data-screen-label="Services">
      <div className="container">
        <div className="section__head reveal">
          <div className="section__head-l">
            <div className="eyebrow">What We Do</div>
            <h2 className="h-section">A small studio.<br/>A long bench of tools.</h2>
            <p className="lede">We take on a handful of custom builds each year alongside our own apps. No agency fluff — you talk to the people writing the code.</p>
          </div>
          <div className="section__index">02 / Services</div>
        </div>

        <div className="services__grid">
          {items.map((it, i) => (
            <div className="service reveal" key={i} style={{transitionDelay: `${i * 0.05}s`}}>
              <div className="service__num">SRV / {String(i + 1).padStart(2, "0")}</div>
              <div className="service__icon">{it.ico}</div>
              <h3 className="service__title">{it.title}</h3>
              <p className="service__body">{it.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Nav, Hero, Products, Services, Strip, Icon, cls });
