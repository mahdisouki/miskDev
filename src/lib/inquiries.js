function endpoint(path) {
  const base = import.meta.env.VITE_API_URL
  if (typeof base !== 'string' || base.trim() === '') return path
  return `${base.replace(/\/$/, '')}${path}`
}

async function postInquiry(path, body) {
  const response = await fetch(endpoint(path), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })

  const text = await response.text()
  let data = null
  if (text) {
    try {
      data = JSON.parse(text)
    } catch {
      throw new Error('Failed to submit')
    }
  }

  if (!response.ok) {
    throw new Error(data?.message || 'Failed to submit')
  }

  return data
}

export function submitContact(body) {
  return postInquiry('/api/contact', body)
}

export function submitQuote(body) {
  return postInquiry('/api/quote', body)
}
