import { useEffect, useState } from "react";

const KEY = "deadlock-sale-deadline";
const DURATION = 5 * 60 * 1000;

function getDeadline(): number {
  try {
    const saved = Number(sessionStorage.getItem(KEY));
    if (Number.isFinite(saved) && saved > 0) return saved;
  } catch {
    // The timer still works if browser storage is unavailable.
  }
  return Date.now() + DURATION;
}

export default function SaleCountdown() {
  const [deadline, setDeadline] = useState(getDeadline);
  const [now, setNow] = useState(Date.now);
  const remaining = Math.max(0, Math.ceil((deadline - now) / 1000));

  useEffect(() => {
    try { sessionStorage.setItem(KEY, String(deadline)); } catch { /* Storage is optional. */ }
    if (Date.now() >= deadline) return;
    const interval = window.setInterval(() => {
      const current = Date.now();
      setNow(current);
      if (current >= deadline) window.clearInterval(interval);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [deadline]);

  function restart() {
    const current = Date.now();
    setNow(current);
    setDeadline(current + DURATION);
  }

  const minutes = Math.floor(remaining / 60).toLocaleString("fa-IR");
  const seconds = (remaining % 60).toLocaleString("fa-IR", { minimumIntegerDigits: 2 });
  return (
    <section className="sale-countdown" aria-labelledby="sale-title">
      <div>
        <h2 id="sale-title">شمارش معکوس پیشنهاد ویژه</h2>
        <p>زمان‌سنج نمایشی فروشگاه</p>
      </div>
      <strong role="timer" aria-label="زمان باقی‌مانده" dir="ltr">{minutes}:{seconds}</strong>
      {remaining === 0 && <button type="button" onClick={restart}>شروع دوباره</button>}
    </section>
  );
}
