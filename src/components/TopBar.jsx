import { useEffect, useState } from "react";

export default function TopBar({ lang, setLang, t }) {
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

      <div className="lang-switch" role="group" aria-label="Language">
        <button
          className={lang === "en" ? "is-active" : ""}
          onClick={() => setLang("en")}
          aria-pressed={lang === "en"}
        >
          EN
        </button>
        <button
          className={lang === "pt" ? "is-active" : ""}
          onClick={() => setLang("pt")}
          aria-pressed={lang === "pt"}
        >
          PT
        </button>
      </div>
    </header>
  );
}
