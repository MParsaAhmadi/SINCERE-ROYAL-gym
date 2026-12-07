import Reveal from "./Reveal.jsx";
import CountUp from "./CountUp.jsx";
import { about } from "../data/content.js";

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container about__grid">
        <Reveal className="about__media">
          <img
            src="gallery/about-exterior.jpg"
            alt="نمای بیرونی باشگاه سینسیر رویال در شب"
            loading="lazy"
          />
        </Reveal>

        <Reveal className="about__body" delay={120}>
          <p className="kicker">درباره ما</p>
          {about.paragraphs.map((p, i) => (
            <p key={i} className="about__text">
              {p}
            </p>
          ))}
          <p className="about__highlight">{about.highlight}</p>
          <div className="stats">
            {about.stats.map((s) => (
              <div key={s.label} className="stat">
                <span className="stat__num gold-text">
                  <CountUp value={s.value} prefix={s.prefix || ""} suffix={s.suffix || ""} />
                </span>
                <span className="stat__label">{s.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
