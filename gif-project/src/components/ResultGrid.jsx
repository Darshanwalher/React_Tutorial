import React, { useEffect } from 'react'
import { fetchPhotos, fetchVideos } from "../api/mediaApi"
import { setError, setResults, setLoading } from "../redux/feature/searchSlice"
import { useDispatch, useSelector } from 'react-redux'
import ResultCard from './ResultCard'

const ResultGrid = () => {
  const dispatch = useDispatch()

  const { query, activeTabs, results, loading, error } = useSelector(
    (store) => store.search
  )

  const DEFAULT_QUERY = "nature" // <-- default query to load first results

  useEffect(() => {
    const searchQuery = query || DEFAULT_QUERY // use default if no query

    const getData = async () => {
      try {
        dispatch(setLoading())
        let data = []

        if (activeTabs === "photos") {
          const response = await fetchPhotos(searchQuery)
          data = response.results.map((items) => ({
            id: items.id,
            type: "photo",
            title: items.alt_description || "Untitled",
            thumbnail: items.urls.small,
            src: items.urls.full,
            url: items.links.html
          }))
        }

        if (activeTabs === "video") {
          const response = await fetchVideos(searchQuery)
          data = response.videos.map((items) => ({
            id: items.id,
            type: "video",
            title: items.user.name,
            thumbnail: items.image,
            src: items.video_files[0].link,
            url: items.url
          }))
        }

        dispatch(setResults(data))
      } catch (err) {
        dispatch(setError(err))
      }
    }

    getData()
  }, [query, activeTabs, dispatch])

  if (error)
    return <div className="p-10 text-red-400">Error: {error}</div>

  if (loading)
    return (
      <div className="p-10 text-center text-zinc-300 text-lg">
        Loading...
      </div>
    )

  return (
    <div className="w-full min-h-screen bg-zinc-950 px-10 py-8 flex flex-wrap gap-6 justify-start">
      {results.map((elem, idx) => (
        <ResultCard key={idx} result={elem} />
      ))}
    </div>
  )
}

export default ResultGrid
