function CountryCard({country}){
  let {name,capital,region,population,flags} = country
  return(
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition border-sky-100">
      <img src={flags.png} className="w-full h-44 object-cover rounded-t-2xl" />
      <div className="p-5 text-sky-900">
        <h2 className="text-xl font-semibold mb-2">
          {name.common}
        </h2>
        <p> Capital: {capital?.[0] || "N/A"}</p>
        <p> Region: {region}</p>
        <p> Population: {population.toLocaleString()}</p>

      </div>
    </div>
  )
}
export default CountryCard