import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const navigate = useNavigate()

  return (
    <section className="home">
      <div className="home-content">
        <h1>Discover Amazing Products</h1>
        <p>
          Browse top quality products at the best prices.  
          Simple. Fast. Reliable.
        </p>

        <button
          className="cta"
          onClick={() => navigate('/product')}
        >
          Explore Products
        </button>
      </div>
    </section>
  )
}

export default Home
