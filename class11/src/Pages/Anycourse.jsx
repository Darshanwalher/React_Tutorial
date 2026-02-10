import React from 'react'
import { useParams } from 'react-router-dom'

const Anycourse = () => {
    const params = useParams()
    
    
  return (
    <div>
      <h1 className='text-5xl underline font-bold fixed  left-[50vw] -translate-x-1/2'>
            <h1>{params.courseId} Course Page</h1>
        </h1>
    </div>
  )
}

export default Anycourse
