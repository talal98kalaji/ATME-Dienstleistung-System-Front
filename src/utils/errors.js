// Normalise an RTK Query / fetch error into a human-readable string.
// Handles DRF shapes: { detail }, { field: [..] }, { non_field_errors: [..] }.
export function getErrorMessage(err, fallback = 'Something went wrong.') {
  if (!err) return fallback

  if (err.status === 'FETCH_ERROR') {
    return `Cannot reach the server at ${import.meta.env.VITE_API_URL}. Is the backend running?`
  }
  if (err.status === 'PARSING_ERROR') return 'Unexpected response from the server.'
  if (err.status === 'TIMEOUT_ERROR') return 'The request timed out.'

  const data = err.data ?? err
  if (typeof data === 'string') return data || fallback
  if (data?.detail) return data.detail

  if (data && typeof data === 'object') {
    const keys = Object.keys(data)
    if (keys.length) {
      const key = keys[0]
      const value = data[key]
      const msg = Array.isArray(value)
        ? value[0]
        : typeof value === 'string'
          ? value
          : JSON.stringify(value)
      return key === 'non_field_errors' || key === 'detail' ? msg : `${key}: ${msg}`
    }
  }

  return fallback
}

export default getErrorMessage
