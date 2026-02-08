import { useEffect, useState } from 'react'
import './MyBookings.css'

function MyBookings() {
  const [bookings, setBookings] = useState([])

  useEffect(() => {
    try {
      const rawTest = localStorage.getItem('bookings')
      const rawLegacy = localStorage.getItem('xevent_bookings')
      const listTest = rawTest ? JSON.parse(rawTest) : []
      const listLegacy = rawLegacy ? JSON.parse(rawLegacy) : []
      const list = Array.isArray(listTest) && listTest.length > 0 ? listTest : listLegacy
      setBookings(Array.isArray(list) ? list : [])
    } catch {
      setBookings([])
    }
  }, [])

  function cancel(id) {
    try {
      const next = bookings.filter((b) => b.id !== id)
      localStorage.setItem('xevent_bookings', JSON.stringify(next))
      setBookings(next)
    } catch {
      // ignore
    }
  }

  return (
    <main className="container bookings">
      <h1>My Bookings</h1>
      {bookings.length === 0 && <p className="muted">No bookings yet.</p>}
      <div className="list">
        {bookings.map((b) => (
          <div className="item" key={b.id}>
            <div className="info">
              <h3>{b.eventName || b.title}</h3>
              <p className="muted">{b.city}, {b.state}</p>
              <p>Date: {b.date || b.bookingDate} • Time: {b.time || b.bookingTime}</p>
            </div>
            <div className="actions">
              <button className="danger" onClick={() => cancel(b.id)}>Cancel</button>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}

export default MyBookings
