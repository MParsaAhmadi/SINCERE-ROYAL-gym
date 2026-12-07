import { goTo } from "../utils.js";

// نوار دعوت به اقدام — سرخ، گوشه‌بریده، با وکتور بدنسازِ کمرنگ داخل کادر
export default function CtaBand() {
  return (
    <section className="cta" aria-label="عضویت">
      <div className="cta__bg" aria-hidden="true">
        <div className="cta__figure">
          <img src="bodybuilder-figure.png" alt="" />
        </div>
      </div>
      <div className="container cta__inner">
        <div className="cta__text">
          <p className="cta__kicker">عضویت محدود</p>
          <h2 className="cta__title">
            آماده‌ای قله رو <span>فتح</span> کنی؟
          </h2>
        </div>
        <a
          className="btn cta__btn"
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            goTo("contact");
          }}
        >
          ثبت‌نام کن
        </a>
      </div>
    </section>
  );
}
