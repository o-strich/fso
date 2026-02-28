import { useState } from 'react'
import {Filter} from "./Components/Filter.jsx"
import {Persons} from "./Components/Persons.jsx"
import {PersonAdditionForm} from "./Components/PersonAdditionForm.jsx"
import {} from "./Components/.jsx"

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', number: '040-123456', id: 1 },
    { name: 'Ada Lovelace', number: '39-44-5323523', id: 2 },
    { name: 'Dan Abramov', number: '12-43-234345', id: 3 },
    { name: 'Mary Poppendieck', number: '39-23-6423122', id: 4 }
  ])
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