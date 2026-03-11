import { useEffect, useState } from "react"
import SearchBar from "./components/SearchBar"
import CountryList from "./components/CountryList"

function App(){
  const [countries,setCountries] = useState([])
  const [filtered,setFiltered] = useState([])
  const [loading,setLoading] = useState(false)
  const [error,setError] = useState(null)
  useEffect(() => {
    setLoading(true)

    fetch("https://restcountries.com/v3.1/all?fields=name,capital,region,population,flags")
      .then(res => {
        if(!res.ok) throw new Error("Failed to fetch")
        return res.json()
      })
      .then(data => {
        setCountries(data)
        setFiltered(data) 
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])
  function handleSearch(query){
    let result = countries.filter(c =>
      c.name.common.toLowerCase().includes(query.toLowerCase())
    )
    setFiltered(result)
  }

  return(
    <div className="min-h-screen bg-gradient-to-blue from-sky-200 via-sky-100 to-amber-100">

      <h1 className="text-5xl text-center py-8 font-semibold text-sky-900">
        🌍 Country Explorer
      </h1>

      <SearchBar onSearch={handleSearch} />
      {loading && (
        <p className="text-center text-sky-800 mt-10">
          Loading countries...
        </p>
      )}
      {error && (
        <p className="text-center text-red-500 mt-10">
          {error}
        </p>
      )}
      {!loading && !error &&
        <CountryList countries={filtered}/>
      }
    </div>
  )
}

export default App