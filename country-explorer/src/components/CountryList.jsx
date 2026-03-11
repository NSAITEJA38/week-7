import CountryCard from "./CountryCard"

function CountryList({countries}){
  return(
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-6 pb-10">
      {
        countries.map((c,idx) =>
          <CountryCard key={idx} country={c}/>
        )
      }
    </div>
  )
}

export default CountryList