import React, { useContext, useState } from 'react'
import Title from '../components/Title'
import CartTotal from '../components/CartTotal'
import { ShopContext } from '../context/ShopContext'

const PlaceOrder = () => {

  const [method, setMethod] = useState('cod')
  const {navigate} = useContext(ShopContext)

  return (
  <div className="place-order-section">
    {/* Left Side */}
    <div className="place-order">

      <div className='place-order-inner'>
        <Title text1={'DELIVERY'} text2={'INFORMATION'} />
      </div>

      <div className='place-order-inner2'>
        <input className='place-order-text' type="text" placeholder='First name' />
        <input className='place-order-text' type="text" placeholder='Last name' />
      </div>

      <input className='place-order-text' type="email" placeholder='Email address' />
      <input className='place-order-text' type="text" placeholder='Street' />

      <div className='place-order-inner2'>
        <input className='place-order-text' type="text" placeholder='City' />
        <input className='place-order-text' type="text" placeholder='State' />
      </div>

      <div className='place-order-inner2'>
        <input className='place-order-text' type="number" placeholder='Zipcode' />
        <input className='place-order-text' type="text" placeholder='Country' />
      </div>

      <input className='place-order-text' type="number" placeholder='Phone' />

    </div>

    {/* Right Side */}

    <div className='place-order-right-section'>
      <div className="place-order-right">
        <CartTotal />
      </div>
      <div className="place-order-right-title">
        <Title text1={'PAYMENT'} text2={'METHOD'} />
        {/* Payment Collection */}

        <div className='payment-method'> 
          <div onClick={() => setMethod('bank transfer')} className="payment-method-inner">
            <p className={`payment-choice ${method === 'bank transfer' ? 'payment-choice-active' : ''}`}></p>
            <p>Bank Transfer</p>
          </div>
          <div onClick={() => setMethod('cod')} className="payment-method-inner">
            <p className={`payment-choice ${method === 'cod' ? 'payment-choice-active' : ''}`}></p>
            <p>Cash on Delivery</p>
          </div>
        </div>

        <div className="place-order-button-container">
          <button onClick={() => navigate('/Orders')} className="place-order-btn">
            PLACE ORDER
          </button>
        </div>
      </div>
    </div>
  </div>
  )
}

export default PlaceOrder
