import React from 'react'
import { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import { Link } from 'react-router-dom'


const ProductItem = ({id, image, name, price}) => {

    const { currency } = useContext(ShopContext)

  return (
    <Link className='product-item' to={`/product/${id}`}>
        <div className='product-img-box'>
            <img className='product-img' src={image[0]} alt="" />
        </div>
        <p className='product-name'>{name}</p>
        <p className='product-price'>{currency} {price}</p>

    </Link>
  )
}

export default ProductItem
