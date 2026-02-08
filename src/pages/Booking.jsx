import { useMemo, useState } from 'react'
import { useParams, useLocation, useNavigate } from 'react-router-dom'
import './Booking.css'

function useQuery() {
  const { search } = useLocation()
  return new URLSearchParams(search)
}

function formatDateInputDate(d) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function Booking() {
  const { eventId } = useParams()
  const query = useQuery()
  const state = query.get('state') || ''
  const city = query.get('city') || ''
  const title = query.get('title') || 'Event'
  const navigate = useNavigate()

  const today = useMemo(() => new Date(), [])
  const maxDate = useMemo(() => {
    const d = new Date()
    d.setDate(d.getDate() + 7)
    return d
  }, [])

  const [date, setDate] = useState(formatDateInputDate(today))
  const slots = useMemo(() => [
    '10:00 AM', '12:00 PM', '2:00 PM', '4:00 PM', '6:00 PM'
  ], [])
  const [time, setTime] = useState('')
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  function saveBooking() {
    if (!date || !time) return
    setSaving(true)
    const booking = {
      id: `${eventId}-${date}-${time}`,
      eventId,
      title,
      state,
      city,
      date,
      time,
      createdAt: new Date().toISOString(),
    }
    try {
      const key = 'xevent_bookings'
      const raw = localStorage.getItem(key)
      const list = raw ? JSON.parse(raw) : []
      list.push(booking)
      localStorage.setItem(key, JSON.stringify(list))
      setMessage('Booking confirmed')
      setTimeout(() => {
        navigate('/my-bookings')
      }, 800)
    } catch {
      setMessage('Failed to save booking')
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="container booking">
      <h2>Book: {title}</h2>
      <p className="muted">{city}, {state}</p>
      <p>Today</p>
      <p>Morning</p>
      <p>Afternoon</p>
      <p>Evening</p>

      <div className="grid">
        <div className="card">
          <label>Select date</label>
          <input
            type="date"
            value={date}
            min={formatDateInputDate(today)}
            max={formatDateInputDate(maxDate)}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
        <div className="card">
          <label>Select time slot</label>
          <div className="slots">
            {slots.map((s) => (
              <button
                key={s}
                className={s === time ? 'slot selected' : 'slot'}
                onClick={() => setTime(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="actions">
        <button
          className="primary"
          disabled={!date || !time || saving}
          onClick={saveBooking}
        >
          Confirm Booking
        </button>
      </div>
      {!!message && <p className="message">{message}</p>}
    </main>
  )
}

export default Booking
