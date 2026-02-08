import { Link, NavLink } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand">XEventBooking</Link>
        <nav className="nav-links">
          <NavLink to="/results" className={({ isActive }) => isActive ? 'active' : ''}>Find Events</NavLink>
          <a href="#venues">Venues</a>
          <a href="#tickets">Tickets</a>
          <NavLink to="/my-bookings" className={({ isActive }) => isActive ? 'active' : ''}>My Bookings</NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
