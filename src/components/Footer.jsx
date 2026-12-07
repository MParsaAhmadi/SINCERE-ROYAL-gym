import Logo from "./Logo.jsx";
import { brand, contact } from "../data/content.js";
import { goTo } from "../utils.js";

const links = [
  { id: "about", label: "معرفی" },
  { id: "gallery", label: "گالری" },
  { id: "facilities", label: "امکانات" },
  { id: "membership", label: "عضویت" },
  { id: "contact", label: "تماس" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Logo size={46} />
          <div>
            <h3 className="footer__name gold-text">{brand.nameFa}</h3>
            <p className="footer__en">{brand.nameEn}</p>
          </div>
        </div>

        <nav className="footer__links">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={(e) => {
                e.preventDefault();
                goTo(l.id);
              }}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="footer__social">
          <a href={contact.instagramUrl} target="_blank" rel="noreferrer">
            اینستاگرام
          </a>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© {new Date().getFullYear()} {brand.nameFa}. تمامی حقوق محفوظ است.</p>
      </div>
    </footer>
  );
}
