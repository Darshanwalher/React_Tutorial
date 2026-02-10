import React, { useState } from 'react'

function App() {

  const [name ,setName] = useState('')

  const [allUsers ,setUsers] = useState([])

  const submitHandler = (dets)=>{
    dets.preventDefault()
    let newAllUsers = [...allUsers]
    newAllUsers.push(name)
    console.log(newAllUsers);
    setUsers(newAllUsers)
    setName('')
  }




  return (
    <div>
      <form onSubmit={(dets)=>{
        submitHandler(dets)
      }}>
        <input type="text" placeholder='Enter ur name : '  value={name} onChange={(e)=>{setName(e.target.value)}}/>
        <button>submit</button>
      </form>
    </div>
  )
}

export default App
