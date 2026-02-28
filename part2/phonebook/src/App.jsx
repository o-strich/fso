import { useState } from 'react'
import { useEffect } from 'react'

import Persons from './Components/Persons'
import Filter from  "./Components/Filter"
import PersonAdditionForm from "./Components/PersonAdditionForm"
import axios from 'axios'


const App = () => {



  const [persons, setPersons] = useState([])

  useEffect(
    ()=>{
      axios
      .get('http://localhost:3001/persons')
      .then(response=>{setPersons(response.data)})
    },[]
  )
  // Filter input value and handlers are defined here
  // then passed to child component Filter because 
  // it will also be used by the filteredPersons variable
  const [filterInput,setFilterInput]=useState('')
  const handleFilter=(e)=>{
    setFilterInput(e.target.value)
  }

  const filteredPersons= filterInput.length==0? persons :persons.filter((person)=>
    person.name.toLowerCase().includes(filterInput.toLowerCase())
  )


  return (
    <div>
      <h2>Phonebook</h2>
      <PersonAdditionForm persons={persons} setPersons={setPersons}/>
      <h2>Numbers</h2>
      <Persons persons={filteredPersons}/>
      <Filter input={filterInput} onChange={handleFilter}/>
      <div> {filterInput}</div>
    </div>
  )
}

export default App