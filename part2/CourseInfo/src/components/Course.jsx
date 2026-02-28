const Course=({course})=>{

  return(
    <li>
      <Header  name={course.name}/>
      <Content parts={course.parts} />
      <Total   parts={course.parts}/>
    </li>
  ) 
}

// Header components that renders the course name
const Header=(props)=>{
  return (
    <h2>
      {props.name}
    </h2>)

}


const Part=({part})=>{
  return(
    <li>
      {part.name} {part.exercises}
    </li>)
}



const Content=({parts})=>{
  return(
    <ul>
      {parts.map((part)=>{
        return(<Part key ={part.id} part={part}/>)
        })}
    </ul>
  )
}
const Total=({parts})=>{
  return(
    <p>Number of exercises {parts.reduce((sum, part)=>{

      return (sum+part.exercises)
      
    },0)}</p>
  )
}

export default Course