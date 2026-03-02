import Person from "./Person"

const Persons =({persons,handleDeletion})=>{

  return (
    <ul>
      {persons.map((person)=>{return (<Person key={person.id} person={person} deletePerson={handleDeletion}/>)})}
      </ul>
  )
}

export default Persons