// Layer akses data dashboard.
//
// Mode 1 (statis): baca JSON dari /data/*.json — dipakai di Netlify
//                  (hosting statis, tidak ada backend).
// Mode 2 (API):    panggil /api/* — dipakai saat backend FastAPI jalan
//                  (dev / VPS / Docker).
//
// Deteksi otomatis: kalau /data/meta.json ada -> statis, selain itu API.

const STATIC_ENDPOINTS = {
  kpi: 'kpi',
  'revenue/month': 'revenue_month',
  'revenue/category': 'revenue_category',
  'revenue/state': 'revenue_state',
  rfm: 'rfm',
  sellers: 'sellers',
  'products/top': 'top_products',
  'sales/city': 'sales_city',
  'reviews/distribution': 'reviews_distribution',
  'payments/distribution': 'payments_distribution',
  'orders/status': 'orders_status',
  'orders/daily': 'orders_daily',
}

let mode = null

async function detectMode() {
  if (mode) return mode
  try {
    const res = await fetch('/data/meta.json', { method: 'HEAD' })
    mode = res.ok ? 'static' : 'api'
  } catch {
    mode = 'api'
  }
  return mode
}

// GET satu endpoint. API: /api/{endpoint}. Statis: /data/{file}.json
export async function getData(endpoint, params = {}) {
  const m = await detectMode()

  if (m === 'static') {
    const file = STATIC_ENDPOINTS[endpoint]
    if (!file) throw new Error(`Endpoint ${endpoint} tidak ada di mode statis`)
    const res = await fetch(`/data/${file}.json`)
    if (!res.ok) throw new Error(`Gagal load /data/${file}.json`)
    return res.json()
  }

  // Mode API
  const { default: api } = await import('./api')
  const res = await api.get(endpoint, { params })
  return res.data
}
