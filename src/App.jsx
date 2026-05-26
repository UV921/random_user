import { useState,useEffect } from "react"
import "./App.css"
 

 

 function App(){
  let [Users,setUsers]=useState([])
  let [page,setpage]=useState(1)
  function pageset(){
    setpage(page+1)}

  useEffect(  ()=>{
    async function fetchdata(){
    const res = await fetch(`https://api.freeapi.app/api/v1/public/randomusers?page=${page}&limit=10`);
    
    const data =await res.json()
    console.log(data)
    console.log(data.data.data[0].name.first)


    setUsers(data.data.data)
  
    
    

    
  
  }fetchdata()


},[page])
  


  return(
    <div className="app">
      <div className="app-header">
        <h1 className="app-title">random user</h1>
        <p className="app-subtitle">Browse profiles from the API</p>
      </div>

      <div className="users-grid">
      {
      Users.map((user)=>(
        <div className="user-card-container">
        <div className="user-card">
        <div className="user-card__image-wrap">
        <img src={user.picture.large} alt="user image" />
        </div>
        <h2 className="user-card__name">{user.name.first}</h2>
        </div>
        </div>
      ))
      }
      </div>

      <div className="app-footer">
      <button onClick={pageset} className="next-button">next</button>
      </div>
    </div>
    

    
  )
  
  
}

export default App