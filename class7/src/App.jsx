import React, { useState } from 'react'
import Card from './components/Card'

const App = () => {

  const [user,setUser] = useState('')
  const [userRole,setuserRole] = useState('')
  const [userDec,setuserDec] = useState('')
  const [userImg,setuserImg] = useState('')

  const localData = JSON.parse(localStorage.getItem('all-users')) || []
  console.log(localData)

  const [alluser,setAlluser] = useState(localData)

  const submitHandler = (dets)=>{
    dets.preventDefault()
    console.log("submitted");

    const oldUser = [...alluser]
    oldUser.push({user,userRole,userImg,userDec})
    setAlluser(oldUser)
    localStorage.setItem('all-users',JSON.stringify(oldUser))

    setUser('')
    setuserRole('')
    setuserDec('')
    setuserImg('')
    
  }
  const deleteHandler = (idx)=>{
    const copyUser = [...alluser]
    copyUser.splice(idx,1)
    setAlluser(copyUser)
    localStorage.setItem('all-users',JSON.stringify(copyUser))
  }
  return (
    <div className='h-screen bg-black text-white' >
      <form className='p-30 flex flex-col items-center  gap-5' onSubmit={(dets)=>{
          submitHandler(dets)
      }}>
        <input
          className="w-full md:w-[58%] px-5 py-4 rounded-xl m-2
                    bg-black/40 text-white text-lg
                    border border-white/20
                    placeholder:text-gray-400
                    focus:outline-none focus:ring-2 focus:ring-emerald-500
                    transition-all duration-300"
          type="text"
          value={user}
          onChange={(dets)=>{
            setUser(dets.target.value)
          }}
          placeholder="👤 Enter your name"
        />

        <input
          className="w-full md:w-[58%] px-5 py-4 rounded-xl m-2
                    bg-black/40 text-white text-lg
                    border border-white/20
                    placeholder:text-gray-400
                    focus:outline-none focus:ring-2 focus:ring-emerald-500
                    transition-all duration-300"
          type="text"
          value={userImg}
          onChange={(dets)=>{
            setuserImg(dets.target.value)
          }}
          placeholder="🖼 Enter image URL"
        />

        <input
          className="w-full md:w-[58%] px-5 py-4 rounded-xl m-2
                    bg-black/40 text-white text-lg
                    border border-white/20
                    placeholder:text-gray-400
                    focus:outline-none focus:ring-2 focus:ring-emerald-500
                    transition-all duration-300"
          type="text"
          value={userRole}
          onChange={(dets)=>{
            setuserRole(dets.target.value)
          }}
          placeholder="💼 Enter your role"
        />

        <input
          className="w-full md:w-[58%] px-5 py-4 rounded-xl m-2
                    bg-black/40 text-white text-lg
                    border border-white/20
                    placeholder:text-gray-400
                    focus:outline-none focus:ring-2 focus:ring-emerald-500
                    transition-all duration-300"
          type="text"
          value={userDec}
          onChange={(dets)=>{
            setuserDec(dets.target.value)
          }}
          placeholder="📝 Enter description"
        />

               <button
      className=" w-[35%] bg-emerald-500 mt-4 py-3 text-xl font-semibold rounded-xl 
        from-emerald-500 to-green-600 hover:scale-[1.02] active:scale-95 
        transition shadow-[0_0_25px_rgba(16,185,129,0.5)] align-middle"
    >
      🚀 Create User
    </button>

      </form>

      <div className="  bg-black px-4 py-10 gap-4 flex flex-wrap">
        {alluser.map(function(elem,idx){
          return <Card elem={elem} deleteHandler = {deleteHandler} idx={idx} />
        })}
    
      </div>


      
    </div>

    
  )
}

export default App
