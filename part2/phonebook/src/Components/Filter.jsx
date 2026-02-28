const Filter=({input,onChange})=>{
  return(
    <div>
      Search: <input value={input} onChange={onChange}/>
    </div>
  )
}



export default Filter