import { useState } from 'react'
import { useEffect } from 'react'

import Persons from './Components/Persons'
import Filter from  "./Components/Filter"
import PersonAdditionForm from "./Components/PersonAdditionForm"

import personService from './services/persons'

const App = () => {



  const [persons, setPersons] = useState([])

  useEffect(
    ()=>{
      personService
      .getAll()
      .then(initialPersons=>{setPersons(initialPersons)})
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
      <PersonAdditionForm persons={persons} setPersons={setPersons} create={personService.create}/>
      <h2>Numbers</h2>
      <Persons persons={filteredPersons} setPersons={setPersons}/>
      <Filter input={filterInput} onChange={handleFilter}/>
      <div> {filterInput}</div>
    </div>
  )
}

export default App