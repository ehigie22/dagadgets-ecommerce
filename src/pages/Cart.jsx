import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import CartTotal from '../components/CartTotal'

const Cart = () => {

  const { products, currency, cartItems, updateQuantity, navigate } = useContext(ShopContext)

  const [cartData, setCartData] = useState([])

  useEffect(() => {
    const tempData = []

    for (const id in cartItems) {
      if (cartItems[id] > 0) {
        tempData.push({
          _id: id,
          quantity: cartItems[id]
        })
      }
    }
  setCartData(tempData)
  }, [cartItems])

  return (
    <div className='cart-display-section'>
      <div className='cart-display'>
        <Title text1={'YOUR'} text2={'CART'} />
      </div>
      <div>
        {
          cartData.map((item, index) => {

            const productData = products.find((product) => product._id === item._id)

            return (
              <div key={index} className='cart-product'>
                <div className='cart-product-inner'>
                  <img className='cart-product-img' src={productData.image[0]} alt="" />
                  <div>
                    <p className='cart-product-name'>{productData.name}</p>
                    <div className='cart-product-price'>
                      <p>{currency} {productData.price}</p>
                    </div>
                  </div>
                </div>
                <input onChange={(e) => {
                  const value = Number(e.target.value)
                  if (value > 0) updateQuantity(item._id, value)
                }} className='product-quantity' type="number" min={1} value={item.quantity} />
                <img onClick={() => updateQuantity(item._id, 0)} className='bin-icon' src={assets.bin_icon} alt="" />
              </div>
            )
          })
        }
      </div>

      <div className="cart-total-display">
        <div className="cart-total-inner">
          <CartTotal />
          <div className='cart-payment-button'>
            <button onClick={() => navigate('/place-order')} className='proceed-payment'>PROCEED TO CHECKOUT</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart

