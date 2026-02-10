import React from 'react'
import { useDispatch } from 'react-redux';
import { removeCollection, removeToast } from '../redux/feature/collectionSlice';

const CollectionCard = ({ item }) => {
  const dispatch = useDispatch()

  const removeFromCollection = (item) => {
    dispatch(removeCollection(item.id))
    dispatch(removeToast())
  }

  return (
    <div className="w-[30vw] h-80 relative rounded-xl 
                    bg-zinc-900 border border-zinc-800 
                    overflow-hidden hover:border-red-500/50
                    transition-all duration-300">

      {/* Media */}
      <a target="_blank" href={item.url} className="block w-full h-full">
        {item.type === 'photo' && (
          <img
            className="h-full w-full object-cover"
            src={item.src}
            alt={item.title}
          />
        )}
        {item.type === 'video' && (
          <video
            className="h-full w-full object-cover"
            autoPlay
            loop
            muted
            src={item.src}
          />
        )}
      </a>

      {/* Bottom Bar */}
      <div className="absolute bottom-0 w-full 
                      bg-zinc-900/90 px-5 py-4 
                      flex items-center justify-between gap-4">

        <h2 className="text-zinc-100 text-sm font-medium truncate">
          {item.title || "Untitled"}
        </h2>

        <button
          onClick={() => removeFromCollection(item)}
          className="px-4 py-2 text-sm rounded-lg 
                     bg-red-600 hover:bg-red-500 
                     text-black font-semibold 
                     active:scale-95 transition-all"
        >
          Remove
        </button>
      </div>
    </div>
  )
}

export default CollectionCard
