const PersonAdditionForm=({handleSubmitPerson,handleNameChange,handlePhoneChange,newName,newPhone})=>{
  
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