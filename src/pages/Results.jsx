import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import './Results.css'

const API_BASE = 'https://eventdata.onrender.com'

async function fetchJSON(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error('Network error')
  return res.json()
}

function useQuery() {
  const { search } = useLocation()
  return new URLSearchParams(search)
}

function Results() {
  const query = useQuery()
  const state = query.get('state') || ''
  const city = query.get('city') || ''
  const navigate = useNavigate()
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!state || !city) return
    setLoading(true)
    setError('')
    const url = `${API_BASE}/events?state=${encodeURIComponent(state)}&city=${encodeURIComponent(city)}`
    fetchJSON(url)
      .then((data) => {
        setEvents(Array.isArray(data) ? data : [])
        if (Array.isArray(data) && data.length === 0) {
          setError('No events found.')
        }
      })
      .catch(() => {
        setEvents([])
        setError('Failed to load events.')
      })
      .finally(() => setLoading(false))
  }, [state, city])

  const countText = `${events.length} events available in ${city}`

  return (
    <main className="container results">
      <h1>{countText}</h1>
      {loading && <p>Loading events…</p>}
      {!!error && <p className="error">{error}</p>}
      <div className="grid">
        {events.map((ev, idx) => {
          const id = ev.id ?? String(idx)
          const title = ev.eventName ?? ev.title ?? ev.name ?? 'Untitled Event'
          const venue = ev.venue ?? ev.location ?? ev.city ?? city
          return (
            <div className="card" key={id}>
              <h3>{title}</h3>
              <p className="muted">{venue}</p>
              <div className="actions">
                <button
                  className="primary"
                  onClick={() =>
                    navigate(`/booking/${encodeURIComponent(id)}?state=${encodeURIComponent(state)}&city=${encodeURIComponent(city)}&title=${encodeURIComponent(title)}`)
                  }
                >
                  Book FREE Event
                </button>
              </div>
            </div>
          )
        })}
      </div>
      {!loading && events.length === 0 && (
        <div className="empty">
          <p>Try a different state or city.</p>
        </div>
      )}
    </main>
  )
}

export default Results
