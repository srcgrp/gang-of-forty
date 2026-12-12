import { useEffect, useState, type ReactNode } from 'react'

const OFFER_DURATION_SECONDS = 5 * 60 * 60

function formatTime(seconds: number): string {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const remainingSeconds = seconds % 60
  return [hours, minutes, remainingSeconds]
    .map((value) => String(value).padStart(2, '0'))
    .join(' : ')
    .replace(/[0-9]/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'[Number(digit)] ?? digit)
}

export default function FlashOfferBanner(): ReactNode {
  const [visible, setVisible] = useState(true)
  const [secondsLeft, setSecondsLeft] = useState(OFFER_DURATION_SECONDS)

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setSecondsLeft((seconds) => Math.max(0, seconds - 1))
    }, 1000)

    return () => window.clearInterval(timerId)
  }, [])

  if (!visible) return null

  return (
    <aside className="flash-offer" aria-label="پیشنهاد شگفت‌انگیز">
      <button
        className="flash-offer-close"
        type="button"
        aria-label="بستن پیشنهاد شگفت‌انگیز"
        onClick={() => setVisible(false)}
      >
        ×
      </button>
      <div className="flash-offer-content">
        <span className="flash-offer-label">پیشنهاد شگفت‌انگیز</span>
        <span
          className="flash-offer-timer"
          aria-label={`زمان باقی‌مانده ${formatTime(secondsLeft)}`}
          aria-live="off"
        >
          {formatTime(secondsLeft)}
        </span>
      </div>
    </aside>
  )
}
