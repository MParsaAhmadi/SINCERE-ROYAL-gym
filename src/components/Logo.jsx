// نشان برند سینسیر رویال — لوگوی رسمی باشگاه (Gold Clover Medallion)
// نسخه‌های ۹۶/۲۵۶/۵۱۲ برای بارگذاری سبک‌تر (srcset)
export default function Logo({ size = 48, animated = false, priority = false }) {
  return (
    <img
      className={`logo ${animated ? "logo--animated" : ""}`}
      src="logo-256.png?v=2"
      srcSet="logo-96.png?v=2 96w, logo-256.png?v=2 256w, logo-320.png?v=2 320w, logo.png?v=2 512w"
      sizes={`${size}px`}
      alt="لوگوی سینسیر رویال"
      width={size}
      height={size}
      draggable={false}
      fetchpriority={priority ? "high" : undefined}
    />
  );
}
