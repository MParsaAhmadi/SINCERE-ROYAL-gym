import { useEffect, useRef } from "react";
import Logo from "./Logo.jsx";
import { brand } from "../data/content.js";
import { goTo } from "../utils.js";

export default function Hero() {
  const handle = (id) => (e) => {
    e.preventDefault();
    goTo(id);
  };

  const glowRef = useRef(null);
  const innerRef = useRef(null);

  // پارالاکس ملایم هیرو هنگام اسکرول
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (glowRef.current)
          glowRef.current.style.opacity = String(Math.max(0.15, 1 - y / 700));
        if (innerRef.current) {
          innerRef.current.style.transform = `translateY(${y * 0.16}px)`;
          innerRef.current.style.opacity = String(Math.max(0, 1 - y / 620));
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // نام برند انگلیسی (SINCERE ROYAL) — دو واژه برای تریتمنت دو‌رنگ
  const [w1, w2] = brand.nameEn.split(" ");

  return (
    <section id="home" className="hero">
      <div className="hero__glow" ref={glowRef} />
      <div className="hero__ring" />
      <div className="hero__aura" />
      <div className="hero__watermark" aria-hidden="true">
        {w2}
      </div>
      <div className="container hero__inner" ref={innerRef}>
        <div className="hero__logo">
          <Logo size={144} priority />
        </div>
        <h1 className="hero__title-en">
          <span className="hero__word hero__word--fill">{w1}</span>
          <span className="hero__word hero__word--outline">{w2}</span>
        </h1>

        <p className="hero__tagline">{brand.tagline}</p>
        <div className="hero__actions">
          {/* اسکرول نرم به اندازه یک صفحه (یک اسلاید) پایین‌تر */}
          <a
            className="btn btn-gold"
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
            }}
          >
            مشاهده بیشتر
          </a>
        </div>
      </div>

      <a className="hero__scroll" href="#about" onClick={handle("about")} aria-label="به پایین بروید">
        <span className="hero__mouse">
          <span />
        </span>
      </a>
    </section>
  );
}
