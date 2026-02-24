import { useState } from 'react'


const Button=({onClick,text})=>{
  return(
    <button onClick={onClick}>{text}</button>
  )
}
const StatisticsLine=({value,text})=>{
  return(
    <p>{text}:{value}</p>
  )
}
const Statistics=({good,neutral,bad})=>{
  const total=bad+good+neutral
  if(total>0){
    return(
      <div>
        <h1>Statistics</h1>
        <StatisticsLine text="Good" value={good} />
        <StatisticsLine text = "Neutral" value={neutral}/>
        <StatisticsLine text = "Bad" value={bad}/>
        <StatisticsLine text = "Total" value={total}/>
        <StatisticsLine text = "Average" value={(good-bad)/(total)}/>
        <StatisticsLine text = "Positive" value={(good/total)*100}/>
      </div>
    )
  }else{
    return( 
      <div>
        <h1>Statistics</h1>
        <p>no statitstics given</p>
      </div>
    )
  }
}
const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const handleGoodClick=()=>{
    const newGoodCounter = good+1
    setGood(newGoodCounter)
  }
  const handleNeutralClick=()=>{
    const newNeutralCounter = neutral+1
    setNeutral(newNeutralCounter)
  }
  const handleBadClick=()=>{
    const newBadCounter = bad+1
    setBad(newBadCounter)
  }


  return (
    <div>
      <h1>
        give good feedback
      </h1>
      <Button onClick={handleGoodClick} text="good"/>
      <Button onClick={handleNeutralClick} text="neutral"/>
      <Button onClick={handleBadClick} text="bad"/>
      <Statistics good={good} neutral={neutral} bad={bad}/>
    </div>
  )
}

export default App