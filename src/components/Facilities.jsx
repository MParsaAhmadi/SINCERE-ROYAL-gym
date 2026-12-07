import Reveal from "./Reveal.jsx";
import { facilities } from "../data/content.js";

// آیکون‌های خطی طلایی (stroke = currentColor)
const icons = {
  dumbbell: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
      <path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10" />
    </svg>
  ),
  pool: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
      <path d="M3 14c2 0 2 1.5 4 1.5S9 14 11 14s2 1.5 4 1.5S17 14 19 14M3 18c2 0 2 1.5 4 1.5S9 18 11 18s2 1.5 4 1.5S17 18 19 18M7 11V5a2 2 0 0 1 4 0M13 11V5a2 2 0 0 1 4 0" />
    </svg>
  ),
  heart: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20s-7-4.6-9-9.2C1.5 7.3 3.3 4.5 6.2 4.5c1.9 0 3.2 1.1 3.8 2 .6-.9 1.9-2 3.8-2 2.9 0 4.7 2.8 3.2 6.3C19 15.4 12 20 12 20Z" />
    </svg>
  ),
  users: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20c0-3.3 2.7-5 6-5s6 1.7 6 5M16 6a3 3 0 0 1 0 6M21 20c0-2.6-1.5-4.2-4-4.8" />
    </svg>
  ),
  spa: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 21c0-5 3-8 8-8-1.5 5-4 8-8 8Zm0 0c0-5-3-8-8-8 1.5 5 4 8 8 8Zm0-9c0-3 2-5 5-5-1 3-2.5 5-5 5Zm0 0c0-3-2-5-5-5 1 3 2.5 5 5 5Z" />
    </svg>
  ),
  parking: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="M9 16V8h3a3 3 0 0 1 0 6H9" />
    </svg>
  ),
};

export default function Facilities() {
  return (
    <section id="facilities" className="section facilities">
      <div className="container">
        <Reveal className="sec-head">
          <p className="kicker">امکانات</p>
          <h2 className="sec-title">
            هر آنچه برای رسیدن به <span className="gold-text">قله</span> نیاز دارید
          </h2>
        </Reveal>

        <div className="fac__grid">
          {facilities.map((f, i) => (
            <Reveal key={f.title} className="fac__reveal" delay={(i % 3) * 100}>
              <div className="fac__card">
                <span className="fac__icon">{icons[f.icon]}</span>
                <div className="fac__body">
                  <h3 className="fac__title">{f.title}</h3>
                  <p className="fac__desc">{f.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
