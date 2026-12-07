import { useEffect, useState } from "react";
import Logo from "./Logo.jsx";
import { brand } from "../data/content.js";
import { goTo } from "../utils.js";

const links = [
  { id: "home", label: "خانه" },
  { id: "about", label: "معرفی" },
  { id: "gallery", label: "گالری" },
  { id: "facilities", label: "امکانات" },
  { id: "membership", label: "عضویت" },
  { id: "contact", label: "تماس" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // نمایش لینک فعال متناسب با بخشی که کاربر در آن است
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const handle = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    goTo(id);
  };

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <div className="container nav__inner">
        <a className="nav__brand" href="#home" onClick={handle("home")}>
          <Logo size={38} />
          <span className="nav__name">{brand.nameFa}</span>
        </a>

        <nav className={`nav__links ${open ? "is-open" : ""}`}>
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={handle(l.id)}
              className={active === l.id ? "is-active" : ""}
            >
              {l.label}
            </a>
          ))}
          <a className="nav__cta btn btn-gold" href="#contact" onClick={handle("contact")}>
            عضویت
          </a>
        </nav>

        <button
          className={`nav__burger ${open ? "is-open" : ""}`}
          aria-label="بازکردن منو"
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
