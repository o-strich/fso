import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'


const Weather=({lat,lon,name})=>{

  const api_key = import.meta.env.VITE_WHEATER_KEY 
  const [capitalWeatherInfo,SetCapitalWeatherInfo]=useState({

    temperature:'',
    wind:'',
    icon:''
  })

  useEffect(
    ()=>{
      
    (axios.get(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${api_key}&units=metric`)
    .then((response)=>{
      SetCapitalWeatherInfo(
        {
          temperature:response.data.main.temp,
          wind:response.data.wind.speed,
          icon:`https://openweathermap.org/img/wn/${response.data.weather[0].icon}@4x.png`
        }
      )
    })
    .catch(error=>console.log(error))
  )
    },[])

  return(
    <div>
        <h2> Weather in {name}</h2>
        <p> Temperature:{capitalWeatherInfo.temperature}</p>
        <p> <img src={capitalWeatherInfo.icon} width={200} height={200}/> Wind:{capitalWeatherInfo.wind}</p>
    </div>
  )
}



const Country=({countryInfo,show})=>{

  const languages=Object.values(countryInfo.languages)

   if (show)return(
    <div>
      <h2>
        {countryInfo.name.common}
      </h2>
      <ul>
        <li>
          {countryInfo.capital}
        </li>
        <li>
          Area {countryInfo.area}
        </li>
      </ul>
      <h2>
        Languages
      </h2>
      <ul>
        {languages.map((language)=>{
          return (<li key={ language}>{language} </li>)
        } )}
      </ul>
      <img src={countryInfo.flags.png} alt="Flag"></img>
      <Weather  lat={countryInfo.latlng[0]} lon={countryInfo.latlng[1]} name={countryInfo.capital} />
    </div>
  )
  else return <p>{countryInfo.name.common}</p>
}




const Countries = ({countries}) => {

  const [toShow,setToShow]=useState(null)

  if (countries.length > 10) {
      return (
        <p>
          Too many matches, specify another filter
        </p>
      )
  }


  else if (countries.length===1) return(<Country countryInfo={countries[0]} show={true}/>)
  else if (countries.length===0) return(<p> No countries found</p>)
  else {
    return(
      countries.map((country)=>{
         return(
         
          <li key= {country.name.common}>
            <Country countryInfo={country} show={toShow===country.name.common}/>
            <button onClick={()=>{
              setToShow(toShow===country.name.common?null:country.name.common)
            }}>
                Show
            </button>
         </li>)
        })
    )
  }
      
}


const Filter=({input,handleFilter})=>{

  return(
    <p>
      Find Countries: <input value={input} onChange={handleFilter}/>
    </p>
  )
}


const App=()=>{
 
  const [countries,setCountries]= useState([])
  const [countriesToShow, setCountriesToShow]=useState([])  
  const [filterInput,setFilterInput]=useState('')

  
  useEffect(() => {
    axios
      .get('https://studies.cs.helsinki.fi/restcountries/api/all')
      .then(response => {
        setCountries(response.data)
      })
    },[]
  )
  

  
   
  const handleFilterInput=(e)=>{
    setFilterInput(e.target.value)
    setCountriesToShow(countries.filter((country)=>{

      return  country.name.common.toLowerCase().includes(e.target.value.toLowerCase())

    }))

  }

  return(

    <div>
      <Filter  input={filterInput} handleFilter={handleFilterInput}/>
      <Countries countries={countriesToShow}/>
    </div>
  )
}


export default App
