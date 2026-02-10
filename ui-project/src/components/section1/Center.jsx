import React from 'react'
import Lefttext from './Lefttext'
import ImageContainer from './ImageContainer'

const Center = () => {
  return (
    <div className=' px-5 py-5 flex gap-10 h-[90vh] bg-red-800 '>
      <Lefttext />
      <ImageContainer />
    </div>
  )
}

export default Center
