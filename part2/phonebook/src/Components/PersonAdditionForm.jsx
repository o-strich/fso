import { useState } from 'react'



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
    
    if(persons.find((person)=>person.name === newName)) alert(`${newName} is already added to phonebook`)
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