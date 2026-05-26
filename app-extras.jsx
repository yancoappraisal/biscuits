/* =========================================================
   Contact, Footer, Tweaks, App shell
   ========================================================= */
const { useState: useS, useEffect: useE, useRef: useR } = React;

/* =========================================================
   Contact (mailto)
   ========================================================= */
function Contact({ email }) {
  const [intent, setIntent] = useS("hire");
  const [name, setName] = useS("");
  const [from, setFrom] = useS("");
  const [topic, setTopic] = useS("");
  const [budget, setBudget] = useS("");
  const [msg, setMsg] = useS("");

  const intents = [
    { id: "hire", title: "Hire the studio", sub: "Custom Android build" },
    { id: "support", title: "App help & support", sub: "Existing Biscuits app" },
  ];

  const submit = (e) => {
    e.preventDefault();
    const subjPrefix = intent === "hire" ? "[Project Inquiry]" : "[App Support]";
    const subject = `${subjPrefix} ${topic || (intent === "hire" ? "New project" : "Help needed")}`;
    const lines = [
      `Hi Biscuits Technology,`,
      ``,
      msg || `(Tell us about your project or issue here…)`,
      ``,
      `— ${name || "[Your name]"}`,
    ];
    if (intent === "hire" && budget) lines.splice(3, 0, `Budget range: ${budget}`, ``);
    const body = encodeURIComponent(lines.join("\n"));
    const url = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${body}`;
    window.location.href = url;
  };

  return (
    <section className="section contact" id="contact" data-screen-label="Contact">
      <div className="container">
        <div className="section__head reveal" style={{marginBottom:48}}>
          <div className="section__head-l">
            <div className="eyebrow">Get In Touch</div>
            <h2 className="h-section">Tell us what you're<br/>building.</h2>
          </div>
          <div className="section__index">02 / Contact</div>
        </div>

        <div className="contact__inner">
          <div className="contact__l reveal">
            <p className="lede">
              Whether you need a custom Android app from scratch or have a question
              about one of ours, drop a line. We read everything, and reply within
              two business days.
            </p>

            <a className="contact__email" href={`mailto:${email}`}>
              <Icon.Mail />
              {email}
            </a>

            <div className="contact__details">
              <div className="contact__detail">
                <div className="contact__detail-ico"><Icon.Clock width={16} height={16} /></div>
                <div>
                  <div className="contact__detail-lbl">Response Time</div>
                  <div className="contact__detail-val">~2 business days · Mon–Fri</div>
                </div>
              </div>
              <div className="contact__detail">
                <div className="contact__detail-ico"><Icon.Globe width={16} height={16} /></div>
                <div>
                  <div className="contact__detail-lbl">Location</div>
                  <div className="contact__detail-val">Remote · US Based</div>
                </div>
              </div>
              <div className="contact__detail">
                <div className="contact__detail-ico"><Icon.Android width={16} height={16} /></div>
                <div>
                  <div className="contact__detail-lbl">Specialty</div>
                  <div className="contact__detail-val">Native Android · Kotlin · Jetpack Compose</div>
                </div>
              </div>
            </div>
          </div>

          <form className="form reveal d-1" onSubmit={submit}>
            <div className="form__head">Secure Channel · Encrypted Mail</div>

            <div className="field">
              <span className="field__lbl">I'd like to…</span>
              <div className="intent-pick">
                {intents.map(it => (
                  <label key={it.id}>
                    <input type="radio" name="intent" value={it.id}
                           checked={intent === it.id}
                           onChange={() => setIntent(it.id)} />
                    <span className="ip-content">
                      <span className="ip-title">{it.title}</span>
                      <span className="ip-sub">{it.sub}</span>
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="field__row">
              <div className="field">
                <label className="field__lbl">Your Name<span className="req">*</span></label>
                <input required value={name} onChange={e => setName(e.target.value)} placeholder="Jane Adventurer" />
              </div>
              <div className="field">
                <label className="field__lbl">Email<span className="req">*</span></label>
                <input required type="email" value={from} onChange={e => setFrom(e.target.value)} placeholder="you@domain.com" />
              </div>
            </div>

            <div className="field">
              <label className="field__lbl">{intent === "hire" ? "Project Title" : "Which app & issue"}</label>
              <input value={topic} onChange={e => setTopic(e.target.value)}
                     placeholder={intent === "hire" ? "e.g. inventory tracker for board game cafes" : "e.g. Budget Companion — bills not syncing"} />
            </div>

            {intent === "hire" && (
              <div className="field">
                <label className="field__lbl">Budget Range</label>
                <select value={budget} onChange={e => setBudget(e.target.value)}>
                  <option value="">Pick a range…</option>
                  <option>Under $10k</option>
                  <option>$10k – $25k</option>
                  <option>$25k – $50k</option>
                  <option>$50k – $100k</option>
                  <option>$100k+ / Ongoing</option>
                  <option>Not sure yet</option>
                </select>
              </div>
            )}

            <div className="field">
              <label className="field__lbl">{intent === "hire" ? "Tell us about it" : "What's happening?"}<span className="req">*</span></label>
              <textarea required value={msg} onChange={e => setMsg(e.target.value)}
                        placeholder={intent === "hire"
                          ? "Goals, audience, must-have features, timeline. Don't overthink — we'll follow up."
                          : "Steps to reproduce, what you expected, what happened. Screenshots welcome."} />
            </div>

            <button type="submit" className="btn form__submit">
              Open Mail to Send
              <Icon.Arrow className="arrow" />
            </button>
            <p style={{fontSize: 11, color: 'var(--ink-faint)', marginTop: 14, fontFamily:'var(--f-mono)', letterSpacing:'.1em'}}>
              ↳ Your default mail app opens with everything pre-filled. Review, then hit send.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   Footer
   ========================================================= */
function Footer({ email }) {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <div className="footer__brand">
              <div className="footer__mark"></div>
              <div className="footer__name">
                BISCUITS
                <span>TECHNOLOGY, LLC</span>
              </div>
            </div>
            <p className="footer__desc">A boutique Android development studio. We build calm, durable apps — for your spreadsheets and your spellbooks.</p>
          </div>
          <div className="footer__col">
            <h4>Apps</h4>
            <ul>
              <li><a href="#apps">Character Forge</a></li>
              <li><a href="#apps">Budget Ledger</a></li>
            </ul>
          </div>
          <div className="footer__col">
            <h4>Studio</h4>
            <ul>
              <li><a href="#contact">Contact</a></li>
              <li><a href={`mailto:${email}`}>{email}</a></li>
            </ul>
          </div>
          <div className="footer__col">
            <h4>Stack</h4>
            <ul>
              <li><a>Kotlin · Compose</a></li>
              <li><a>Material 3</a></li>
              <li><a>Android Studio</a></li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <div>© {year} Biscuits Technology, LLC · All rights reserved</div>
          <div>
            Crafted with <span style={{color:'var(--gold)'}}>♦</span> for cats, code &amp; critical hits
            <span className="dot"></span>
            biscuitstechnology.com
          </div>
        </div>
      </div>
    </footer>
  );
}

/* =========================================================
   D20 Roll toast (easter egg copy)
   ========================================================= */
const ROLL_FLAVOR = {
  1: { t: "NATURAL 1", s: "Critical fumble. Try again, brave one." },
  2: { t: "Roll 2", s: "Better luck next round." },
  3: { t: "Roll 3", s: "The dice giveth and taketh." },
  4: { t: "Roll 4", s: "A modest attempt." },
  5: { t: "Roll 5", s: "Not quite a hit." },
  6: { t: "Roll 6", s: "Could be worse." },
  7: { t: "Roll 7", s: "Lucky in some realms." },
  8: { t: "Roll 8", s: "Middling fortune." },
  9: { t: "Roll 9", s: "So close to ten." },
  10: { t: "Roll 10", s: "Right down the middle." },
  11: { t: "Roll 11", s: "Above average." },
  12: { t: "Roll 12", s: "Decent swing." },
  13: { t: "Roll 13", s: "Unlucky for some — not you." },
  14: { t: "Roll 14", s: "Solid hit." },
  15: { t: "Roll 15", s: "Good roll!" },
  16: { t: "Roll 16", s: "Strong performance." },
  17: { t: "Roll 17", s: "Very nice." },
  18: { t: "Roll 18", s: "Excellent!" },
  19: { t: "Roll 19", s: "Nearly perfect." },
  20: { t: "NATURAL 20", s: "Critical hit! The cat approves." },
};

function RollToast({ value, show }) {
  const meta = ROLL_FLAVOR[value] || ROLL_FLAVOR[10];
  return (
    <div className={cls("roll-toast", show && "show")} role="status" aria-live="polite">
      <div className="roll-toast__d">{value}</div>
      <div>
        <div className="roll-toast__t">{meta.t}</div>
        <div className="roll-toast__s">{meta.s}</div>
      </div>
    </div>
  );
}

/* =========================================================
   Scroll reveal hook
   ========================================================= */
function useReveal() {
  useE(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -50px 0px" });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* =========================================================
   Tweaks panel (subtle: brand intensity + tagline + colors)
   ========================================================= */
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "tagline": "Biscuits Technology builds polished native Android apps — for the spreadsheets you sweat over and the campaigns you live for. Two crafts, one studio.",
  "accent": "teal",
  "circuitIntensity": 0.7,
  "showD20": true
}/*EDITMODE-END*/;

function Tweaks({ tweaks, setTweak, visible, onClose }) {
  const accents = [
    { id: "teal", label: "Teal", color: "#5BB594" },
    { id: "gold", label: "Gold", color: "#C9A961" },
    { id: "amethyst", label: "Amethyst", color: "#9C7DD8" },
  ];

  // Apply accent live by overriding --teal token
  useE(() => {
    const root = document.documentElement;
    const map = {
      teal:    { c: "#5BB594", b: "#7AD8B5" },
      gold:    { c: "#C9A961", b: "#E8C77A" },
      amethyst:{ c: "#9C7DD8", b: "#BFA3F0" },
    };
    const v = map[tweaks.accent] || map.teal;
    root.style.setProperty("--teal", v.c);
    root.style.setProperty("--teal-bright", v.b);
    root.style.setProperty("--teal-glow", v.c + "5C");
  }, [tweaks.accent]);

  useE(() => {
    document.querySelector(".hero__circuits")?.style.setProperty("opacity", tweaks.circuitIntensity);
  }, [tweaks.circuitIntensity]);

  useE(() => {
    document.querySelector(".d20")?.style.setProperty("display", tweaks.showD20 ? "" : "none");
  }, [tweaks.showD20]);

  if (!visible) return null;

  return (
    <div style={{
      position: "fixed", bottom: 24, right: 24, width: 320,
      background: "rgba(13,17,23,0.96)", backdropFilter: "blur(12px)",
      border: "1px solid var(--line-strong)", color: "var(--ink)",
      padding: 20, zIndex: 300, fontSize: 13, fontFamily: "var(--f-body)",
      boxShadow: "0 30px 60px -20px rgba(0,0,0,0.7)"
    }}>
      <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom: 16, paddingBottom: 12, borderBottom: "1px solid var(--line)"}}>
        <div style={{fontFamily:"var(--f-display)", fontSize:11, letterSpacing:".22em", color:"var(--teal)", textTransform:"uppercase"}}>
          Tweaks
        </div>
        <button onClick={onClose} style={{color:"var(--ink-dim)", fontSize:18, lineHeight:1, padding:4}}>×</button>
      </div>

      <div style={{marginBottom: 16}}>
        <div style={{fontSize:11, letterSpacing:".16em", textTransform:"uppercase", color:"var(--ink-dim)", marginBottom:8, fontFamily:"var(--f-mono)"}}>Accent</div>
        <div style={{display:"flex", gap:8}}>
          {accents.map(a => (
            <button key={a.id} onClick={() => setTweak("accent", a.id)}
                    style={{
                      flex:1, padding:"8px 6px", border: tweaks.accent === a.id ? `1px solid ${a.color}` : "1px solid var(--line)",
                      background: tweaks.accent === a.id ? a.color + "1A" : "transparent",
                      color: tweaks.accent === a.id ? a.color : "var(--ink-soft)",
                      fontFamily:"var(--f-mono)", fontSize:11, letterSpacing:".1em", cursor:"pointer"
                    }}>
              <span style={{display:"inline-block", width:10, height:10, background:a.color, borderRadius:"50%", marginRight:6, verticalAlign:"middle"}}></span>
              {a.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{marginBottom: 16}}>
        <div style={{display:"flex", justifyContent:"space-between", fontSize:11, letterSpacing:".16em", textTransform:"uppercase", color:"var(--ink-dim)", marginBottom:8, fontFamily:"var(--f-mono)"}}>
          <span>Circuit Lines</span><span>{Math.round(tweaks.circuitIntensity * 100)}%</span>
        </div>
        <input type="range" min="0" max="1" step="0.05" value={tweaks.circuitIntensity}
               onChange={e => setTweak("circuitIntensity", parseFloat(e.target.value))}
               style={{width:"100%", accentColor:"var(--teal)"}} />
      </div>

      <div style={{marginBottom: 16, display:"flex", justifyContent:"space-between", alignItems:"center"}}>
        <span style={{fontSize:11, letterSpacing:".16em", textTransform:"uppercase", color:"var(--ink-dim)", fontFamily:"var(--f-mono)"}}>D20 Easter Egg</span>
        <button onClick={() => setTweak("showD20", !tweaks.showD20)}
                style={{
                  width:42, height:22, borderRadius:11,
                  background: tweaks.showD20 ? "var(--teal)" : "var(--line)",
                  position:"relative", cursor:"pointer", padding:0
                }}>
          <span style={{
            position:"absolute", top:2, left: tweaks.showD20 ? 22 : 2,
            width:18, height:18, borderRadius:"50%",
            background:"#fff", transition:"left .2s ease"
          }}></span>
        </button>
      </div>

      <div>
        <div style={{fontSize:11, letterSpacing:".16em", textTransform:"uppercase", color:"var(--ink-dim)", marginBottom:8, fontFamily:"var(--f-mono)"}}>Hero Tagline</div>
        <textarea value={tweaks.tagline} onChange={e => setTweak("tagline", e.target.value)}
                  style={{
                    width:"100%", minHeight:80, background:"var(--bg)",
                    border:"1px solid var(--line)", color:"var(--ink)",
                    padding:"10px 12px", fontSize:12.5, fontFamily:"var(--f-body)",
                    lineHeight:1.5, resize:"vertical"
                  }} />
      </div>
    </div>
  );
}

/* =========================================================
   App shell
   ========================================================= */
function App() {
  const EMAIL = "info@biscuitstechnology.com";

  // d20 state
  const [d20Value, setD20Value] = useS(20);
  const [rolling, setRolling] = useS(false);
  const [toast, setToast] = useS(false);
  const toastTimer = useR(null);

  const roll = () => {
    if (rolling) return;
    setRolling(true);
    // Animate intermediate values
    const t0 = Date.now();
    const flick = setInterval(() => {
      setD20Value(1 + Math.floor(Math.random() * 20));
    }, 80);
    setTimeout(() => {
      clearInterval(flick);
      const final = 1 + Math.floor(Math.random() * 20);
      setD20Value(final);
      setRolling(false);
      setToast(true);
      clearTimeout(toastTimer.current);
      toastTimer.current = setTimeout(() => setToast(false), 3200);
    }, 1300);
  };

  // Tweaks
  const [tweaks, setTweaks] = useS(TWEAK_DEFAULTS);
  const setTweak = (k, v) => {
    const next = { ...tweaks, [k]: v };
    setTweaks(next);
    window.parent.postMessage({ type: "__edit_mode_set_keys", edits: { [k]: v } }, "*");
  };
  const [tweakOpen, setTweakOpen] = useS(false);

  useE(() => {
    const onMsg = (e) => {
      if (!e.data) return;
      if (e.data.type === "__activate_edit_mode") setTweakOpen(true);
      else if (e.data.type === "__deactivate_edit_mode") setTweakOpen(false);
    };
    window.addEventListener("message", onMsg);
    window.parent.postMessage({ type: "__edit_mode_available" }, "*");
    return () => window.removeEventListener("message", onMsg);
  }, []);

  useReveal();

  return (
    <>
      <Nav />
      <main>
        <Hero onRoll={roll} d20Value={d20Value} rolling={rolling} tagline={tweaks.tagline} />
        <Products />
        <Strip />
        <Contact email={EMAIL} />
      </main>
      <Footer email={EMAIL} />
      <RollToast value={d20Value} show={toast} />
      <Tweaks tweaks={tweaks} setTweak={setTweak} visible={tweakOpen}
              onClose={() => { setTweakOpen(false); window.parent.postMessage({ type: "__edit_mode_dismissed" }, "*"); }} />
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
