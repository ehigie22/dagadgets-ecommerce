import React, { useState, useContext } from 'react'

const Login = () => {

  const [currentState, setCurrentState] = useState('Login')
  const onSubmitHandler = async (event) => {
    event.preventDefault()
  }

  return (
    <form onSubmit={onSubmitHandler} className='login-section'>
      <div className="login-inner">
        <p className='login-title'>{currentState}</p>
        <hr className='login-divider' />
      </div>
      {currentState === 'Login' ? '' : <input className='login-input' type="text" placeholder='Name' required  />}
      <input className='login-input' type="email" placeholder='Email' required  />
      <input className='login-input' type="password" placeholder='Password' required  />
      <div className="forgot-password-container">
        <p className='forgot-password'>Forgot your password?</p>

        {
          currentState === 'Login'
          ? <p onClick={() => setCurrentState('Sign Up')} className='create-account-text'>Create account</p>
          : <p onClick={() => setCurrentState('Login')} className='login-account-text'>Login Here</p>
        }
      </div>
      <button className='login-switch-btn'>{currentState === 'Login' ? 'Sign In' : 'Sign Up'}</button>
    </form>
  )
}

export default Login
