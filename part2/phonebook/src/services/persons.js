import axios from 'axios'

const URL="http://localhost:3001/persons"

const getAll=()=>{
    return axios.get(URL)
    .then(response =>(response.data))
}

const create =(object)=>{
   return axios.post(URL,object)
   .then(response=>response.data) 
}

const update=(id,object)=>{
    return axios.put(`${URL}/${id}`,object)
    .then(response=>response.data)
}

const deleteNote=(id)=>{
    return axios.delete(`${URL}/${id}`).
    then(response=>response.data)
}
export default {getAll,create,update,deleteNote}