import Person from "./Person"
import personService from '../services/persons'
const Persons =({persons,setPersons})=>{

  const handleDeletion=(id)=>{
    const personToDelete=persons.find(person =>person.id===id)
    
    if(window.confirm(`Delete ${personToDelete.name}?`)){
      
      personService.deleteNote(id).
        then(()=>{
          
          setPersons( persons.filter((person)=>person.id !==id ))
      })
        .catch((err) => {
          console.log(err);
        })
    }
  }

  return (
    <ul>
      {persons.map((person)=>{return (<Person key={person.id} person={person} deletePerson={handleDeletion}/>)})}
      </ul>
  )
}

export default Persons