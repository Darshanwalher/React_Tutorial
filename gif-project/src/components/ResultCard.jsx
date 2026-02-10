import React from 'react'
import { useDispatch } from 'react-redux'
import { addCollection, addedToast } from '../redux/feature/collectionSlice'

const ResultCard = (props) => {
  const dispatch = useDispatch()

  const addToCollection = (item) => {
    dispatch(addCollection(item))
    dispatch(addedToast(item))
  }

  return (
    <div className="w-[30vw] h-80 relative rounded-xl 
                    bg-zinc-900 border border-zinc-800 
                    overflow-hidden hover:border-emerald-500/40 
                    transition-all duration-300">

      {/* Media */}
      <a
        target="_blank"
        href={props.result.url}
        className="block w-full h-full"
      >
        {props.result.type === 'photo' && (
          <img
            className="h-full w-full object-cover"
            src={props.result.src}
            alt=""
          />
        )}

        {props.result.type === 'video' && (
          <video
            className="h-full w-full object-cover"
            autoPlay
            loop
            muted
            src={props.result.src}
          />
        )}
      </a>

      {/* Bottom Bar */}
      <div className="absolute bottom-0 w-full 
                      bg-zinc-900/90 px-5 py-4 
                      flex items-center justify-between gap-4">

        <h2 className="text-zinc-100 text-sm font-medium truncate">
          {props.result.title || "Untitled"}
        </h2>

        <button
          onClick={() => addToCollection(props.result)}
          className="px-4 py-2 text-sm rounded-lg 
                     bg-emerald-600 hover:bg-emerald-500 
                     text-black font-semibold 
                     active:scale-95 transition-all"
        >
          Save
        </button>
      </div>
    </div>
  )
}

export default ResultCard
