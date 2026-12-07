import Reveal from "./Reveal.jsx";
import { gallery } from "../data/content.js";

export default function Gallery() {
  return (
    <section id="gallery" className="section gallery">
      <div className="container">
        <Reveal className="sec-head">
          <p className="kicker">گالری</p>
          <h2 className="sec-title">
            فضایی برای <span className="gold-text">بهترین نسخه</span> خودتان
          </h2>
          <p className="sec-sub">گوشه‌ای از محیط لوکس و تجهیزات حرفه‌ای سینسیر رویال</p>
        </Reveal>

        <div className="gallery__grid">
          {gallery.map((g, i) => (
            <Reveal key={g.id} className="gallery__item" delay={(i % 3) * 90}>
              <img
                className="gallery__img"
                src={g.img}
                alt={g.title}
                loading="lazy"
                style={{ aspectRatio: g.ratio, objectPosition: g.pos || "center" }}
              />
              <div className="gallery__cap">
                <strong>{g.title}</strong>
                <span>{g.caption}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
