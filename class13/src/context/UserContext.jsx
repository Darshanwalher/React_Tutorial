import React, { createContext } from 'react'

export const userDataContext  = createContext()

const UserContext = (props) => {
  return (
    <div>
      {props.children}
    </div>
  )
}

export default UserContext
