import { useState } from 'react'
import personService from '../services/persons'


const PersonAdditionForm=({persons,setPersons,create})=>{

  const [newName, setNewName] = useState('')
  const [newPhone,setNewPhone]= useState('')

  const handleNameChange= (event)=>{
    setNewName(event.target.value)
  }

    const handlePhoneChange=(e)=>{
    e.preventDefault()
    setNewPhone(e.target.value)
  }

  //we first verify that the person doesnt exist in the phonebook
  //and then we update the Persons array
  const handleSubmitPerson = (event)=>{
    event.preventDefault()
    const existingPerson=persons.find((person)=>person.name.toLowerCase() === newName.toLowerCase())
    if(existingPerson){

        if(window.confirm(`${existingPerson.name} already exists, do you want to update their number?`)){
          const personToUpdate={...existingPerson,number:newPhone}
          personService.update(existingPerson.id,personToUpdate)
          .then((changedPerson=>setPersons(persons.map(person => person.id === existingPerson.id ? changedPerson : person))))
        }

      }
    else{
      
      const newPerson={
        name: newName,
        number: newPhone
      }
      create(newPerson).then((responsePerson)=>{
        setPersons(persons.concat(responsePerson))
        setNewName("")
        setNewPhone("")
      })
    }
  }
  return(
    <form onSubmit={handleSubmitPerson}>
        <div>
          name: <input value={newName} onChange={handleNameChange}/>
        </div>
        <div>
          phone: <input value ={newPhone} onChange={handlePhoneChange}/>
        </div>
        <div>
          <button type="submit">add</button>
        </div>
    </form>
  )
}

export default PersonAdditionForm