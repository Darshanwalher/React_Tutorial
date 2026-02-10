import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTabs } from '../redux/feature/searchSlice'

const Tabs = () => {
  const tabs = ['photos', 'video']
  const dispatch = useDispatch()
  const activeTab = useSelector((state) => state.search.activeTabs)

  return (
    <div className="flex justify-center gap-3 px-6 py-6">
      {tabs.map((tab, idx) => {
        const isActive = activeTab === tab

        return (
          <button
            key={idx}
            onClick={() => dispatch(setActiveTabs(tab))}
            className={`
              px-5 py-2 rounded-lg capitalize text-sm font-medium
              border transition-all duration-200
              active:scale-95 cursor-pointer
              ${
                isActive
                  ? 'bg-zinc-800 border-emerald-500 text-emerald-400'
                  : 'bg-zinc-900 border-zinc-700 text-zinc-400 hover:bg-zinc-800'
              }
            `}
          >
            {tab}
          </button>
        )
      })}
    </div>
  )
}

export default Tabs
