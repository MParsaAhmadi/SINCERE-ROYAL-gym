import { useEffect, useState } from "react";

const STORAGE_KEY = "sr-preview-banner-dismissed";

// بنر شناور «نسخه پیش‌نمایش» — پایین صفحه، ظریف و غیرمزاحم، قابل بستن.
// انتخاب «بستن» در localStorage مرورگر ذخیره می‌شود تا دوباره نشان داده نشود.
export default function PreviewBanner() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = localStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      /* localStorage در دسترس نیست — بنر نمایش داده می‌شود */
    }
    if (dismissed) return undefined;

    setMounted(true);
    // تأخیر کوتاه تا با انیمیشن ورود هیرو تداخل نکند
    const t = setTimeout(() => setVisible(true), 800);
    return () => clearTimeout(t);
  }, []);

  // فضای خالی پایین فوتر فقط تا وقتی بنر باز است — تا محتوایی زیر آن پنهان نماند
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("has-preview-banner", mounted);
    return () => root.classList.remove("has-preview-banner");
  }, [mounted]);

  const close = () => {
    setVisible(false);
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* نادیده بگیر */
    }
    setTimeout(() => setMounted(false), 400);
  };

  if (!mounted) return null;

  return (
    <div
      className={`preview-banner${visible ? " is-visible" : ""}`}
      role="status"
    >
      <span className="preview-banner__icon" aria-hidden="true">
        <svg
          viewBox="0 0 24 24"
          width="19"
          height="19"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      </span>

      <p className="preview-banner__text">
        <strong>نسخه پیش‌نمایش وب‌سایت سینسیر رویال</strong>
        <span>این نسخه جهت بررسی و تأیید اولیه طراحی شده است.</span>
      </p>

      <button
        type="button"
        className="preview-banner__close"
        onClick={close}
        aria-label="بستن بنر پیش‌نمایش"
      >
        <svg
          viewBox="0 0 24 24"
          width="13"
          height="13"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        >
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </div>
  );
}
