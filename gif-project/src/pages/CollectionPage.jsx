import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import CollectionCard from '../components/CollectionCard'
import { clearCollection } from '../redux/feature/collectionSlice'

const CollectionPage = () => {
  const collection = useSelector(state => state.collection.items)
  const dispatch = useDispatch()

  const clearAll = () => {
    dispatch(clearCollection())
  }

  return (
    <div className="min-h-screen bg-zinc-950 px-10 py-6 overflow-auto">

      {collection.length > 0 ? (
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-medium text-zinc-100">
            Your Collection
          </h2>

          <button 
            onClick={clearAll}
            className="active:scale-95 transition-all cursor-pointer
                       bg-red-600 px-6 py-3 text-lg font-semibold rounded-lg
                       hover:bg-red-500"
          >
            Clear Collection
          </button>
        </div>
      ) : (
        <h2 className="text-5xl py-10 text-zinc-400 text-center font-medium">
          Collection is Empty
        </h2>
      )}

      <div className="flex flex-wrap gap-6 justify-start">
        {collection.map((item, idx) => (
          <CollectionCard key={idx} item={item} />
        ))}
      </div>
    </div>
  )
}

export default CollectionPage
