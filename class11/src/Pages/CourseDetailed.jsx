import React from 'react'
import { useParams } from 'react-router-dom'

const CourseDetailed = () => {
    const params = useParams()
  return (
    <div>
      <h1 className='text-5xl underline font-bold fixed  left-[50vw] -translate-x-1/2'>
            {params.courseId} Course Deatil Page
      </h1>
    </div>
  )
}

export default CourseDetailed
