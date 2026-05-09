import { dictionaries } from "./i18n/index.js";
import { useLang } from "./hooks/useLang.js";
import { useTheme } from "./hooks/useTheme.js";
import { useReveal } from "./hooks/useReveal.js";

import TopBar from "./components/TopBar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Work from "./components/Work.jsx";
import Skills from "./components/Skills.jsx";
import Education from "./components/Education.jsx";
import Contact from "./components/Contact.jsx";
import Cursor from "./components/Cursor.jsx";

export default function App() {
  const [lang, setLang] = useLang();
  const [theme] = useTheme(); // theme persists; toggle UI can be added later
  const t = dictionaries[lang];

  // Re-run reveal observer on language change so new content animates in.
  useReveal(lang);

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
      <Cursor />
    </>
  );
}
