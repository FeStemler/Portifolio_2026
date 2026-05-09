/* global React, ReactDOM, PORTFOLIO_DATA */
const { useState, useEffect, useRef, useMemo, useCallback } = React;

// ----------------------------------------------------------------------------
// Reveal-on-scroll hook
// ----------------------------------------------------------------------------
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -10% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
}

// ----------------------------------------------------------------------------
// Top bar
// ----------------------------------------------------------------------------
function TopBar({ lang, setLang, t }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={"topbar" + (scrolled ? " is-scrolled" : "")}>
      <div className="brand">
        <div className="brand-mark">FS</div>
        <span>Felipe&nbsp;Stemler</span>
        <span className="brand-status">{t.hero.meta[3].v}</span>
      </div>

      <nav className="nav" aria-label="Section navigation">
        <a href="#about"><span className="num">01</span>{t.nav.about}</a>
        <a href="#work"><span className="num">02</span>{t.nav.work}</a>
        <a href="#skills"><span className="num">03</span>{t.nav.skills}</a>
        <a href="#education"><span className="num">04</span>{t.nav.education}</a>
        <a href="#contact"><span className="num">05</span>{t.nav.contact}</a>
      </nav>

      <div
        className="lang-switch"
        role="group"
        aria-label="Language">
        
        <button
          className={lang === "en" ? "is-active" : ""}
          onClick={() => setLang("en")}
          aria-pressed={lang === "en"}>
          EN</button>
        <button
          className={lang === "pt" ? "is-active" : ""}
          onClick={() => setLang("pt")}
          aria-pressed={lang === "pt"}>
          PT</button>
      </div>
    </header>);

}

// ----------------------------------------------------------------------------
// Hero
// ----------------------------------------------------------------------------
function Hero({ t, lang }) {
  // Tagline rendered word-by-word with serif + accent emphasis
  // EN: ["Building","fast","interfaces","for","fintech","at scale."]
  // PT: ["Construindo","interfaces","rápidas","para","fintech","em escala."]
  const renderTagline = () => {
    const words = t.hero.tagline;
    return words.map((w, i) => {
      let cls = "w";
      // emphasize the word "fast"/"rápidas" with accent + italic serif
      if (lang === "en" && (w === "fast" || w === "fintech")) cls += " accent";
      if (lang === "pt" && (w === "rápidas" || w === "fintech")) cls += " accent";
      const isItalic = lang === "en" && w === "interfaces" || lang === "pt" && w === "interfaces";
      return (
        <React.Fragment key={i}>
          <span className={cls + (isItalic ? " italic" : "")}>{w}</span>
          {i < words.length - 1 && " "}
        </React.Fragment>);

    });
  };

  // split name for serif accent
  const [first, ...rest] = t.hero.name.split(" ");
  const last = rest.join(" ");

  return (
    <section className="hero" id="top">
      <div className="container">
        <div className="hero-eyebrow eyebrow reveal in">
          <span>{t.hero.eyebrow}</span>
        </div>

        <h1 className="hero-title">
          <span className="name-row reveal in" style={{ transitionDelay: "60ms" }}>{first}</span>
          <span className="name-row name-last reveal in" style={{ transitionDelay: "180ms" }}>{last}</span>
        </h1>

        <div className="hero-grid">
          <div>
            <p className="hero-tagline reveal in" style={{ transitionDelay: "260ms" }}>
              {renderTagline()}
            </p>
            <p className="hero-lead reveal in" style={{ transitionDelay: "360ms" }}>
              {t.hero.lead}
            </p>
            <div className="hero-ctas reveal in" style={{ transitionDelay: "420ms" }}>
              <a className="btn btn-primary" href="#contact">
                {t.hero.cta}
                <span className="arrow">→</span>
              </a>
              <a className="btn btn-ghost" href="#work">
                {t.hero.ctaSecondary}
              </a>
            </div>
          </div>

          <div className="hero-meta reveal in" style={{ transitionDelay: "500ms" }}>
            {t.hero.meta.map((m, i) =>
            <div className="hero-meta-cell" key={i}>
                <span className="k">{m.k}</span>
                <span className="v">{m.v}</span>
              </div>
            )}
          </div>
        </div>

        <div className="hero-foot">
          <div className="hero-foot-left">
            <span className="scroll-indicator" aria-hidden="true"></span>
            <span>{t.ui.scroll}</span>
          </div>
          <div className="marquee" aria-hidden="true">
            <div className="marquee-track">
              <MarqueeContent />
              <MarqueeContent />
            </div>
          </div>
        </div>
      </div>
    </section>);

}

function MarqueeContent() {
  const items = ["React", "Angular", "TypeScript", "Next.js", "Flutter", "Node.js", "Tailwind", "SASS", "Azure DevOps", "CI/CD", "PHP", "Performance"];
  return (
    <span>
      {items.map((it, i) =>
      <React.Fragment key={i}>
          {it}
          <span className="dot"></span>
        </React.Fragment>
      )}
    </span>);

}

// ----------------------------------------------------------------------------
// Section header
// ----------------------------------------------------------------------------
function SectionHead({ kicker, title, italicWord }) {
  // optional: render last word in italic serif for visual rhythm
  const renderTitle = () => {
    if (!italicWord) return title;
    const idx = title.toLowerCase().indexOf(italicWord.toLowerCase());
    if (idx < 0) return title;
    return (
      <>
        {title.slice(0, idx)}
        <span className="serif">{title.slice(idx, idx + italicWord.length)}</span>
        {title.slice(idx + italicWord.length)}
      </>);

  };
  return (
    <div className="section-head reveal">
      <div className="kicker">{kicker}</div>
      <h2 className="section-title">{renderTitle()}</h2>
    </div>);

}

// ----------------------------------------------------------------------------
// About
// ----------------------------------------------------------------------------
function About({ t }) {
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHead kicker={t.about.kicker} title={t.about.title} />
        <div className="about-body">
          <div className="about-paras">
            {t.about.body.map((p, i) =>
            <p key={i} className="reveal" style={{ transitionDelay: `${i * 80}ms` }}>{p}</p>
            )}
          </div>
          <div className="highlights reveal">
            {t.about.highlights.map((h, i) =>
            <div className="highlight" key={i}>
                <div className="n">{h.n}</div>
                <div className="l">{h.l}</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>);

}

// ----------------------------------------------------------------------------
// Work
// ----------------------------------------------------------------------------
function Work({ t }) {
  return (
    <section className="section" id="work">
      <div className="container">
        <SectionHead kicker={t.work.kicker} title={t.work.title} italicWord={t.work.title.split(" ").pop()} />
        <div className="jobs">
          {t.work.jobs.map((job, i) =>
          <article className="job reveal" key={i} style={{ transitionDelay: `${i * 60}ms`, padding: "36px 36px 36px 0px" }}>
              <div className="job-period">
                <span className={"tag" + (i === 0 ? " now" : "")}>{job.tag}</span>
                <span>{job.period}</span>
                <span>{job.location}</span>
              </div>
              <header className="job-headline">
                <h3 className="job-company" style={{ margin: "36px 0px" }}>{job.company}</h3>
                <div className="job-role">{job.role}</div>
              </header>
              <div className="job-content">
                <p className="job-summary">{job.summary}</p>
                <ul className="job-bullets">
                  {job.bullets.map((b, j) => <li key={j}>{b}</li>)}
                </ul>
                <div className="job-stack">
                  {job.stack.map((s, j) => <span className="chip" key={j}>{s}</span>)}
                </div>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>);

}

// ----------------------------------------------------------------------------
// Skills
// ----------------------------------------------------------------------------
function Skills({ t }) {
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHead kicker={t.skills.kicker} title={t.skills.title} />
        <div className="skills-grid reveal">
          {t.skills.groups.map((g, i) =>
          <div className="skill-group" key={i}>
              <div className="skill-group-label">{g.label}</div>
              <div className="skill-items">
                {g.items.map((it, j) => <span className="skill-item" key={j}>{it}</span>)}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}

// ----------------------------------------------------------------------------
// Education
// ----------------------------------------------------------------------------
function Education({ t }) {
  return (
    <section className="section" id="education">
      <div className="container">
        <SectionHead kicker={t.education.kicker} title={t.education.title} />
        <div className="edu-grid">
          {t.education.items.map((e, i) =>
          <article className="edu-card reveal" key={i} style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="eyebrow">{`/0${i + 1}`}</div>
              <h3 className="edu-degree">{e.degree}</h3>
              <div className="edu-school">{e.school}</div>
              <div className="edu-period">{e.period}</div>
            </article>
          )}
        </div>
      </div>
    </section>);

}

// ----------------------------------------------------------------------------
// Contact
// ----------------------------------------------------------------------------
function Contact({ t, lang }) {
  const [copied, setCopied] = useState(null);

  const onCopy = async (e, c) => {
    if (!c.href) return;
    if (c.href.startsWith("mailto:") || c.href.startsWith("tel:")) {
      e.preventDefault();
      try {
        await navigator.clipboard.writeText(c.v);
        setCopied(c.k);
        setTimeout(() => setCopied(null), 1400);
      } catch {
        // fall back: actually navigate
        window.location.href = c.href;
      }
    }
  };

  // Big sign-off: "Let's / talk." or "Vamos / conversar."
  const signoff = lang === "en" ?
  <>Let's<br /><span className="serif">talk.</span></> :
  <>Vamos<br /><span className="serif">conversar.</span></>;

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <SectionHead kicker={t.contact.kicker} title={t.contact.title} />
        <p className="contact-lead reveal">{t.contact.lead}</p>

        <div className="channels reveal">
          {t.contact.channels.map((c, i) =>
          <a
            className="channel"
            key={i}
            href={c.href || "#"}
            target={c.href && c.href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            onClick={(e) => onCopy(e, c)}>
            
              <span className="channel-info">
                <span className="k">{c.k}</span>
                <span className="v">{c.v}</span>
              </span>
              <span className={"channel-copy" + (copied === c.k ? " copied" : "")}>
                {copied === c.k ? t.ui.copied : t.ui.copy}
              </span>
              <span className="channel-arrow" aria-hidden="true">↗</span>
            </a>
          )}
        </div>

        <div className="signoff">
          <h2 className="signoff-word reveal">{signoff}</h2>
          <div className="signoff-foot">
            <span>© {t.contact.footer}</span>
            <span className="right">
              <span>fe.stemler@gmail.com</span>
              <span>·</span>
              <span>BH / MG / BR</span>
            </span>
          </div>
        </div>
      </div>
    </section>);

}

// ----------------------------------------------------------------------------
// Cursor
// ----------------------------------------------------------------------------
function Cursor() {
  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;
    const dot = document.createElement("div");
    dot.className = "cursor";
    document.body.appendChild(dot);
    let x = 0,y = 0,tx = 0,ty = 0;
    const onMove = (e) => {tx = e.clientX;ty = e.clientY;};
    const tick = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      dot.style.transform = `translate(${x}px, ${y}px) translate(-50%,-50%)`;
      raf = requestAnimationFrame(tick);
    };
    let raf = requestAnimationFrame(tick);
    window.addEventListener("mousemove", onMove);
    const onOver = (e) => {
      const target = e.target.closest("a, button, .job, .skill-item, .channel, .edu-card");
      dot.style.width = target ? "28px" : "8px";
      dot.style.height = target ? "28px" : "8px";
    };
    window.addEventListener("mouseover", onOver);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      dot.remove();
    };
  }, []);
  return null;
}

// ----------------------------------------------------------------------------
// Tweaks
// ----------------------------------------------------------------------------
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "warm",
  "showCursor": true,
  "tagline": "fast"
} /*EDITMODE-END*/;

function PortfolioTweaks({ tweaks, setTweak }) {
  const TweaksPanel = window.TweaksPanel;
  const TweakSection = window.TweakSection;
  const TweakRadio = window.TweakRadio;
  const TweakToggle = window.TweakToggle;
  if (!TweaksPanel) return null;
  return (
    <TweaksPanel title="Tweaks">
      <TweakSection title="Theme">
        <TweakRadio
          label="Palette"
          value={tweaks.theme}
          onChange={(v) => setTweak("theme", v)}
          options={[
          { value: "warm", label: "Warm" },
          { value: "cool", label: "Cool" },
          { value: "light", label: "Light" }]
          } />
        
      </TweakSection>
      <TweakSection title="Motion">
        <TweakToggle
          label="Custom cursor"
          value={tweaks.showCursor}
          onChange={(v) => setTweak("showCursor", v)} />
        
      </TweakSection>
    </TweaksPanel>);

}

// ----------------------------------------------------------------------------
// App
// ----------------------------------------------------------------------------
function App() {
  // language detection: prefer browser locale once
  const initialLang = (() => {
    try {
      const stored = localStorage.getItem("fs_lang");
      if (stored === "en" || stored === "pt") return stored;
      const nav = (navigator.language || "en").toLowerCase();
      return nav.startsWith("pt") ? "pt" : "en";
    } catch {return "en";}
  })();
  const [lang, setLangState] = useState(initialLang);
  const setLang = (l) => {
    setLangState(l);
    try {localStorage.setItem("fs_lang", l);} catch {}
    document.documentElement.lang = l === "pt" ? "pt-BR" : "en";
  };
  useEffect(() => {document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";}, [lang]);

  const t = window.PORTFOLIO_DATA[lang];

  // tweaks
  const useTweaks = window.useTweaks;
  const [tweaks, setTweak] = useTweaks ? useTweaks(TWEAK_DEFAULTS) : [TWEAK_DEFAULTS, () => {}];

  useEffect(() => {
    document.documentElement.dataset.theme =
    tweaks.theme === "warm" ? "" : tweaks.theme;
  }, [tweaks.theme]);

  useReveal();

  return (
    <>
      <TopBar lang={lang} setLang={setLang} t={t} />
      <main key={lang}>
        <Hero t={t} lang={lang} />
        <About t={t} />
        <Work t={t} />
        <Skills t={t} />
        <Education t={t} />
        <Contact t={t} lang={lang} />
      </main>
      {tweaks.showCursor && <Cursor />}
      <PortfolioTweaks tweaks={tweaks} setTweak={setTweak} />
    </>);

}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);