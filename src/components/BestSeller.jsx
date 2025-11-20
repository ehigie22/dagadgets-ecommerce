import React, { useContext, useEffect, useState } from 'react'
import Title from './Title'
import { ShopContext } from '../context/ShopContext'
import ProductItem from './ProductItem'

const BestSeller = () => {

    const {products} = useContext(ShopContext)
    const [bestSeller, setBestSeller] = useState([])

    useEffect(() => {
        const bestProduct = products.filter((item) => (item.bestSeller))
        setBestSeller(bestProduct.slice(0, 5))
    }, [])
  return (
    <div className='bestseller-section'>
                <div className=' bestseller-inner'>
            <Title text1={'BEST'} text2={'SELLERS'} />
            <p className='bestseller-second-inner'>
                 Discover our most popular picks loved by customers⚡
                Shop the top-rated products everyone's talking about!🔥📱</p>
        </div>

        {/* Rendering Products */}
        <div className='products-render'>
            {
                bestSeller.map((item, index) => (
                    <ProductItem key={index} id={item._id} name={item.name} image={item.image} price={item.price}/>
                ))
            }
        </div>
    </div>
  )
}

export default BestSeller
