import { Routes, Route, Link } from 'react-router-dom'
import './App.css'
import Home from './pages/Home.jsx'
import Results from './pages/Results.jsx'
import Booking from './pages/Booking.jsx'
import MyBookings from './pages/MyBookings.jsx'
import Navbar from './components/Navbar.jsx'

function App() {
  return (
    <div className="app">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/results" element={<Results />} />
        <Route path="/booking/:eventId" element={<Booking />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route
          path="*"
          element={
            <div style={{ padding: '2rem' }}>
              <h2>Page Not Found</h2>
              <Link to="/">Go back home</Link>
            </div>
          }
        />
      </Routes>
    </div>
  )
}

export default App
