import React from "react";

export default function HomeSection({
  id,
  heroImageSrc,
  heroImageAlt,
  titleMain,
  titleLine,
  highlightWord,
  subtitle,
  ctaLabel,
  ctaHref,
}) {
  const parts = titleLine.split(highlightWord);

  return (
    <section id={id} className="home-section">
      <div className="hero">
        <img src={heroImageSrc} alt={heroImageAlt} className="hero-img" />
        <div className="hero-copy">
          <h1 className="typing-text">
            <span>{titleMain}</span>
          </h1>

          <h1>
            {parts[0]}
            <span className="dorado">
              <em>{highlightWord}</em>
            </span>
            {parts[1]}
          </h1>

          <p>{subtitle}</p>
          <a href={ctaHref} className="cta-btn">
            {ctaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
