import { useEffect, useState } from 'react'
import type { LoadState, Stock } from '../types'
import { getJSON } from '../api/client'
import { isStock } from '../api/guards'

const API_BASE = import.meta.env.VITE_API_URL ?? '/api'

export function useStock(): LoadState<Stock> {
  const [state, setState] = useState<LoadState<Stock>>({ status: 'loading' })

  useEffect(() => {
    let ignore = false
    getJSON(`${API_BASE}/stock.json`)
      .then((data) => {
        if (ignore) return
        if (!isStock(data)) {
          setState({ status: 'error', message: 'داده موجودی محصولات نامعتبر است' })
          return
        }
        setState({ status: 'success', data })
      })
      .catch(() => {
        if (ignore) return
        setState({ status: 'error', message: 'دریافت موجودی محصولات ناموفق بود.' })
      })

    return () => {
      ignore = true
    }
  }, [])

  return state
}
