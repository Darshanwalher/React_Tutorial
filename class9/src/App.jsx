import React from 'react'
import axios from 'axios'
import { useState } from 'react'

const App = () => {

  const[allData,setAlldata] = useState([])

  async function getData(){
    const response = await axios.get('https://jsonplaceholder.typicode.com/users')
    setAlldata(response.data)
  }
  return (
    <div>
      <button onClick={getData}>Get data</button>
      {allData.map(function(elem,idx){
        return <h1 key={idx}>{elem.name}</h1>
      })}
    </div>
  )
}

export default App
