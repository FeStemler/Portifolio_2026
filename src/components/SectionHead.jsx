import { Fragment } from "react";

export default function SectionHead({ kicker, title, italicWord }) {
  const renderTitle = () => {
    if (!italicWord) return title;
    const idx = title.toLowerCase().indexOf(italicWord.toLowerCase());
    if (idx < 0) return title;
    return (
      <>
        {title.slice(0, idx)}
        <span className="serif">{title.slice(idx, idx + italicWord.length)}</span>
        {title.slice(idx + italicWord.length)}
      </>
    );
  };
  return (
    <div className="section-head reveal">
      <div className="kicker">{kicker}</div>
      <h2 className="section-title">{renderTitle()}</h2>
    </div>
  );
}
