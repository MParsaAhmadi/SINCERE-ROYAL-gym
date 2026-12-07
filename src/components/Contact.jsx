import Reveal from "./Reveal.jsx";
import { contact } from "../data/content.js";

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal className="sec-head">
          <p className="kicker">تماس با ما</p>
          <h2 className="sec-title">
            ما را در <span className="gold-text">سینسیر رویال</span> ملاقات کنید
          </h2>
        </Reveal>

        <div className="contact__grid">
          <Reveal className="contact__info">
            <ul className="info">
              <li>
                <span className="info__icon">⌖</span>
                <div>
                  <strong>آدرس</strong>
                  <p>{contact.address}</p>
                </div>
              </li>
              <li>
                <span className="info__icon">☏</span>
                <div>
                  <strong>تلفن</strong>
                  <p>
                    <a href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a>
                  </p>
                </div>
              </li>
              <li>
                <span className="info__icon">⏱</span>
                <div>
                  <strong>ساعت کاری</strong>
                  <p>{contact.hours}</p>
                </div>
              </li>
              <li>
                <span className="info__icon">⎈</span>
                <div>
                  <strong>اینستاگرام</strong>
                  <p>
                    <a href={contact.instagramUrl} target="_blank" rel="noreferrer">
                      @{contact.instagram}
                    </a>
                  </p>
                </div>
              </li>
            </ul>
            <a className="btn btn-gold" href={contact.mapsUrl} target="_blank" rel="noreferrer">
              مسیریابی در نقشه
            </a>
          </Reveal>

          <Reveal className="contact__map" delay={120}>
            <div className="contact__map-frame">
              <iframe
                src="https://maps.google.com/maps?q=%D8%AA%D9%87%D8%B1%D8%A7%D9%86%20%D8%AA%D8%AC%D8%B1%DB%8C%D8%B4%20%DA%A9%D9%88%DA%86%D9%87%20%D8%A8%D9%86%D9%81%D8%B4%D9%87&output=embed"
                title="نقشه باشگاه سینسیر رویال — تهران، ولنجک، خیابان بنفشه"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
