import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decreament, increament, increamentByAmount } from './redux/counterSlice';

const App = () => {
  const dispatch = useDispatch();
  const count = useSelector((state)=>state.counter.value);
  const [num, setNum] = useState(5)
  return (
    <div>
        <h1>{count}</h1>
        <button onClick={()=>{
          dispatch(increament())
        }}>Increament
        </button>

        <button onClick={()=>{
          dispatch(decreament())
        }}>Decreament
        </button>

        <input type="number" value={num} onChange={(e)=>{
          e.preventDefault
          setNum(e.target.value);
        }} />

        <button onClick={()=>{
          dispatch(increamentByAmount(Number(num)))
        }}>IncreamentByAmount
        </button>

        
    </div>
  )
}

export default App
