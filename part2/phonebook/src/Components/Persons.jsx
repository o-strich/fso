import Person from "./Person"

const Persons =({persons})=>{
  return (
    <ul>
      {persons.map((person)=>{return (<Person key={person.id} person={person}/>)})}
      </ul>
  )
}

export default Persons