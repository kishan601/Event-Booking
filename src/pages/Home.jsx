import { useEffect, useMemo, useState } from 'react'
import { useNavigate, createSearchParams } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import './Home.css'

const API_BASE = 'https://eventdata.onrender.com'

async function fetchJSON(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error('Network error')
  return res.json()
}

function Home() {
  const navigate = useNavigate()
  const [states, setStates] = useState([])
  const [cities, setCities] = useState([])
  const [selectedState, setSelectedState] = useState('')
  const [selectedCity, setSelectedCity] = useState('')
  const [loadingCities, setLoadingCities] = useState(false)
  const [error, setError] = useState('')
  const [openState, setOpenState] = useState(false)
  const [openCity, setOpenCity] = useState(false)
  const fallbackCities = { Texas: ['Austin'] }

  useEffect(() => {
    fetchJSON(`${API_BASE}/states`)
      .then((data) => setStates(Array.isArray(data) ? data : []))
      .catch(() => setStates([]))
  }, [])

  useEffect(() => {
    if (!selectedState) {
      setCities([])
      setSelectedCity('')
      return
    }
    setLoadingCities(true)
    setError('')
    const url = `${API_BASE}/cities/${encodeURIComponent(selectedState)}`
    fetchJSON(url)
      .then((data) => {
        if (Array.isArray(data)) {
          setCities(data)
        } else {
          setCities(fallbackCities[selectedState] || [])
          setError('No cities found for the selected state.')
        }
      })
      .catch(() => {
        setCities(fallbackCities[selectedState] || [])
        setError('Failed to load cities.')
      })
      .finally(() => setLoadingCities(false))
  }, [selectedState])

  function onSearch() {
    if (!selectedState || !selectedCity) return
    navigate({
      pathname: '/results',
      search: `?${createSearchParams({ state: selectedState, city: selectedCity })}`,
    })
  }

  const heroSlides = useMemo(() => [
    { id: 1, title: 'Discover Events Near You', subtitle: 'Concerts, sports, and more' },
    { id: 2, title: 'Book Seamlessly', subtitle: 'Pick a date and time slot' },
    { id: 3, title: 'Track Your Bookings', subtitle: 'Stay organized effortlessly' },
  ], [])

  return (
    <main>
      <section className="hero">
        <div className="container">
          <Swiper spaceBetween={16} slidesPerView={1} autoplay={{ delay: 3000 }}>
            {heroSlides.map((s) => (
              <SwiperSlide key={s.id}>
                <div className="hero-card">
                  <h1>{s.title}</h1>
                  <p>{s.subtitle}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      <section className="search container">
        <h2>Find Events</h2>
        <div className="search-row">
          <div className="field">
            <label>State</label>
            <div id="state" className="dropdown" onClick={() => setOpenState(!openState)}>
              <span>{selectedState || 'Select a state'}</span>
            </div>
            {openState && (
              <ul className="menu">
                {states.map((s) => (
                  <li key={s} onClick={() => { setSelectedState(s); setOpenState(false); }}>{s}</li>
                ))}
              </ul>
            )}
          </div>
          <div className="field">
            <label>City</label>
            <div
              id="city"
              className="dropdown"
              onClick={() => selectedState && setOpenCity(!openCity)}
            >
              <span>{selectedCity || (loadingCities ? 'Loading…' : 'Select a city')}</span>
            </div>
            {openCity && (
              <ul className="menu">
                {cities.map((c) => (
                  <li key={c} onClick={() => { setSelectedCity(c); setOpenCity(false); }}>{c}</li>
                ))}
              </ul>
            )}
            {!!error && <small className="error">{error}</small>}
          </div>
          <button id="searchBtn" className="primary" onClick={onSearch} disabled={!selectedState || !selectedCity}>
            Search
          </button>
        </div>
      </section>
    </main>
  )
}

export default Home
