// کمکی: اسکرول نرم به یک بخش بر اساس id
export function goTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}
