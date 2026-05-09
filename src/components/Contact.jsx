import { useState } from "react";
import SectionHead from "./SectionHead.jsx";

export default function Contact({ t, lang }) {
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
        window.location.href = c.href;
      }
    }
  };

  const signoff =
    lang === "en" ? (
      <>
        Let's<br />
        <span className="serif">talk.</span>
      </>
    ) : (
      <>
        Vamos<br />
        <span className="serif">conversar.</span>
      </>
    );

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <SectionHead kicker={t.contact.kicker} title={t.contact.title} />
        <p className="contact-lead reveal">{t.contact.lead}</p>

        <div className="channels reveal">
          {t.contact.channels.map((c, i) => (
            <a
              className="channel"
              key={i}
              href={c.href || "#"}
              target={c.href && c.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              onClick={(e) => onCopy(e, c)}
            >
              <span className="channel-info">
                <span className="k">{c.k}</span>
                <span className="v">{c.v}</span>
              </span>
              <span className={"channel-copy" + (copied === c.k ? " copied" : "")}>
                {copied === c.k ? t.ui.copied : t.ui.copy}
              </span>
              <span className="channel-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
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
    </section>
  );
}
