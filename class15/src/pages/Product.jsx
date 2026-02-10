import React, { useContext } from 'react'
import { ProductDataContext } from '../context/ProductContext'
import { Link } from 'react-router-dom'

const Product = () => {

    const productData = useContext(ProductDataContext)

    let render = '';

    if(productData.length > 0){
        render = productData.map((elem,idx)=>{
      return <Link  className='product' key={idx} to={`/product/${elem.id}`}>
        <div className='prodcutInfo'>
          <img src={elem.image} alt="" />
          <h2>{elem.title}</h2>
          
          <div className="bottom">
              <h3>{elem.rating.rate} ⭐</h3> 
              <p>{elem.category}</p>
          </div>
        </div>
      </Link>

    })
    }

  return (
    <div className='allproducts'>
    {render}
    </div>
  )
}

export default Product
