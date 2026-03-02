import { useState } from 'react'
import { useEffect } from 'react'

import Persons from './Components/Persons'
import Filter from  "./Components/Filter"
import PersonAdditionForm from "./Components/PersonAdditionForm"
import Notification from './Components/Notification'
import personService from './services/persons'

const App = () => {

  const [persons, setPersons] = useState([])
  const [message, setMessage] = useState(null)

  useEffect(
    ()=>{
      personService
      .getAll()
      .then(initialPersons=>{setPersons(initialPersons)})
    },[]
  )

  const [newName, setNewName] = useState('')
  const [newPhone,setNewPhone]= useState('')

  const handleNameChange= (event)=>{
    setNewName(event.target.value)
  }

  const handlePhoneChange=(e)=>{
    e.preventDefault()
    setNewPhone(e.target.value)
  }

  const handleSubmitPerson = (event)=>{
      event.preventDefault()
      const existingPerson=persons.find((person)=>person.name.toLowerCase() === newName.toLowerCase())
      if(existingPerson){
  
          if(window.confirm(`${existingPerson.name} already exists, do you want to update their number?`)){
            const personToUpdate={...existingPerson,number:newPhone}
            personService.update(existingPerson.id,personToUpdate)
            .then((changedPerson)=>{
              setPersons(persons.map(person => person.id === existingPerson.id ? changedPerson : person))
              setMessage("Number Updated")
              setTimeout(()=>{
                setMessage(null)
              },5000)})
            .catch((error)=>{
              setMessage(`Error: ${personToUpdate.name} was already deleted`)
              console.log(error)
              console.log (message)
              setTimeout(()=>{
                setMessage(null)
              },5000)
              setPersons(persons.filter((p)=>{p.id!== personToUpdate.id}))
              }
            )
          }
  
        }
      else{
        
        const newPerson={
          name: newName,
          number: newPhone
        }
        personService.create(newPerson).then((responsePerson)=>{
          setPersons(persons.concat(responsePerson))
          setNewName("")
          setNewPhone("")
          
          setMessage(`Added ${responsePerson.name}`)
          setTimeout(()=>{
            setMessage(null)
          },5000)
        })
      }
    }




  const [filterInput,setFilterInput]=useState('')
  const handleFilter=(e)=>{
    setFilterInput(e.target.value)
  }

  const filteredPersons= filterInput.length==0? persons :persons.filter((person)=>
    person.name.toLowerCase().includes(filterInput.toLowerCase())
  )



    const handleDeletion=(id)=>{
      const personToDelete=persons.find(person =>person.id===id)
      
      if(window.confirm(`Delete ${personToDelete.name}?`)){
        
        personService.deleteNote(id).
          then(()=>{
            

            setPersons( persons.filter((person)=>person.id !==id ))
        })
          .catch((err) => {
            console.log(err);
              setMessage(`Error: ${personToDelete.name} was already deleted`)
              console.log(err)
              console.log (message)
              setTimeout(()=>{
                setMessage(null)
              },5000)
              setPersons(persons.filter((p)=>{p.id!== personToDelete.id}))
          })
      }
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <PersonAdditionForm newName={newName} newPhone={newPhone} handleSubmitPerson={handleSubmitPerson} handleNameChange={handleNameChange} handlePhoneChange={handlePhoneChange}/>
      <Notification message={message}/>
      <h2>Numbers</h2>
      <Persons persons={filteredPersons} handleDeletion={handleDeletion}/>
      <Filter input={filterInput} onChange={handleFilter}/>
      
      <div> {filterInput}</div>
    </div>
  )
}

export default App