import React, { useState } from 'react'

const App = () => {



 
  let [num, setNum] = useState(89);
  
  return (
    <div>
      <h1>{num}</h1>
      <button onClick={()=>{
        setNum(num + 1);

        
      }}>increment</button>
    </div>
  )
}

export default App
