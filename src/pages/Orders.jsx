import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title'

const Orders = () => {

  const { products, currency} = useContext(ShopContext)
  return (
    <div className='order-section'>
      <div className="orders-inner">
        <Title text1={'MY'} text2={'ORDERS'} />
      </div>

      <div className="orders-data-container">
        {
          products.slice(1, 4).map((item, index) => (
            <div key={index} className="orders-data-inner">
              <div className='orders-product-display'>
                <img className='cart-product-img' src={item.image[0]} alt="" />
                <div>
                  <p className='cart-product-name'>{item.name}</p>
                  <div className='price-quantity-display'>
                    <p>{currency} {item.price}</p>
                    <p>Quantity: 1</p>
                  </div>
                  <p className='order-date'>Date: <span className='order-date-display'>17 November, 2025</span></p>
                </div>
              </div>
              <div className='ready-to-ship-section'>
                <div className='ready-to-ship-inner'>
                  <p className='ready-to-ship-dot'></p>
                  <p className='ready-to-ship-text'>Ready to ship</p>
                </div>
                <button className='track-order-btn'>Track Order</button>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Orders
