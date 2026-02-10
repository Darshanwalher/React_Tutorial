import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setQuery } from '../redux/feature/searchSlice'

const SearchBar = () => {
  const [text, setText] = useState('')
  const dispatch = useDispatch()

  const submitHandler = (e) => {
    e.preventDefault()
    dispatch(setQuery(text))
    setText('')
  }

  return (
    <div className="flex justify-center px-6 py-6">
      <form
        onSubmit={submitHandler}
        className="flex w-full max-w-2xl gap-3 
                   bg-zinc-900 border border-zinc-800 
                   p-3 rounded-xl"
      >
        <input
          className="
            flex-1 px-4 py-2 rounded-lg
            bg-zinc-950 text-zinc-100
            placeholder-zinc-500
            outline-none
            focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500
            border border-zinc-800
          "
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
          type="text"
          placeholder="Search media..."
        />

        <button
          type="submit"
          className="
            px-6 py-2 rounded-lg
            bg-emerald-600 text-black font-semibold
            hover:bg-emerald-500
            transition-all duration-200
            active:scale-95
          "
        >
          Search
        </button>
      </form>
    </div>
  )
}

export default SearchBar
