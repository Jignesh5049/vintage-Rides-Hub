import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCarContext } from '../context/CarContext'
import './SearchBar.css'

const SearchBar = () => {
  const [query, setQuery] = useState('')
  const { setSearchQuery } = useCarContext()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setSearchQuery(query.trim())
    navigate('/buy')
  }

  return (
    <form className="archive-search" onSubmit={handleSubmit} role="search">
      <label htmlFor="hero-search-input" className="sr-only">
        Search vehicles
      </label>
      <input
        id="hero-search-input"
        type="text"
        placeholder="Search by marque, model, or year — e.g. Ambassador, Creta, 1988"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="archive-search-input"
      />
      <button type="submit" className="btn btn-primary archive-search-btn">
        Search Archive
      </button>
    </form>
  )
}

export default SearchBar
