import Reveal from "./Reveal.jsx";
import { plans } from "../data/content.js";
import { goTo } from "../utils.js";

export default function Membership() {
  return (
    <section id="membership" className="section membership">
      <div className="container">
        <Reveal className="sec-head">
          <p className="kicker">عضویت</p>
          <h2 className="sec-title">
            بسته‌ای <span className="gold-text">شایسته</span> شما
          </h2>
          <p className="sec-sub">قیمت‌ها و جزئیات نهایی را از باشگاه استعلام بگیرید</p>
        </Reveal>

        <div className="plans">
          {plans.map((p, i) => (
            <Reveal key={p.name} className="plan__reveal" delay={i * 120}>
              <div className={`plan plan--${p.tone} ${p.featured ? "plan--featured" : ""}`}>
                {p.featured && <span className="plan__badge">محبوب‌ترین</span>}
                <h3 className="plan__name">{p.name}</h3>
                <p className="plan__desc">{p.desc}</p>
                <ul className="plan__feats">
                  {p.feats.map((f) => (
                    <li key={f}>
                      <span className="tick">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="plan__price">
                  <span>{p.price}</span>
                  <small>{p.period}</small>
                </div>
                <button
                  className={`btn ${p.featured ? "btn-gold" : "btn-ghost"}`}
                  onClick={() => goTo("contact")}
                >
                  انتخاب و ثبت‌نام
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
