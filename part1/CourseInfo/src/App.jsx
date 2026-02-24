

const Header=(props)=>{
  return (
    <h1>
      {props.course}
    </h1>)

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
      <Part part={parts[0]}/>
      <Part part={parts[1]}/>
      <Part part={parts[2]}/>
    </ul>
  )
}
const Total=(props)=>{
  return(
    <p>Number of exercises {props.part1 + props.part2 + props.part3}</p>
  )
}
const App = () => {
  const course = {
    name: 'Half Stack application development',
    parts: [
      {
        name: 'Fundamentals of React',
        exercises: 10
      },
      {
        name: 'Using props to pass data',
        exercises: 7
      },
      {
        name: 'State of a component',
        exercises: 14
      }
    ]
  }


  return (
    <div>
      <Header course={course.name}/>
      <Content parts={course.parts}/>
      <Total   
        part1= {course.parts[0].exercises}
        part2= {course.parts[1].exercises}
        part3= {course.parts[2].exercises}
      />
    </div>
  )
}

export default App