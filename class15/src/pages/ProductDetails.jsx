import React, { useContext } from 'react'
import { ProductDataContext } from '../context/ProductContext'
import { useParams } from 'react-router-dom'

const ProductDetails = () => {
  const productData = useContext(ProductDataContext)
  const { id } = useParams()

  const selectedProduct = productData.find(
    (elem) => elem.id === Number(id)
  )

  if (!selectedProduct) return <h2>Loading...</h2>

  return (
    <section className="product-detail">
      <div className="product-card">

        <div className="product-image">
          <img src={selectedProduct.image} alt={selectedProduct.title} />
        </div>

        <div className="product-info">
          <h1>{selectedProduct.title}</h1>

          <div className="rating">
            ⭐ {selectedProduct.rating.rate}
            <span>({selectedProduct.rating.count} reviews)</span>
          </div>

          <p className="description">
            {selectedProduct.description}
          </p>

          <h2 className="price">₹ {selectedProduct.price}</h2>

          <div className="actions">
            <button className="buy">Buy Now</button>
            <button className="cart">Add to Cart</button>
          </div>

        </div>
      </div>
    </section>
  )
}

export default ProductDetails
