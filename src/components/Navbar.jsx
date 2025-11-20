import React, { useContext } from 'react'
import { useState } from 'react'
import {assets} from  '../assets/assets'
import { Link, NavLink } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'

const Navbar = () => {
    const [visible, setVisible] = useState(false)

    const {setShowSearch, getCartCount} = useContext(ShopContext)
  return (
    <div className = 'nav-container'>

       <Link to='/' className='logo-header'> 
       <h1 className='my-logo'>║🛒 DaGadgets║</h1>
       </Link>
        <ul className='menu-section'>
            <NavLink  to="/" className='nav-link'>
                <p>HOME</p>
                <hr className='hr-underline' />
            </NavLink>
            <NavLink  to="/gadgets" className='nav-link' >
                <p>GADGETS</p>
                <hr className='hr-underline' />
            </NavLink>
            <NavLink to="/about" className='nav-link'>
                <p>ABOUT</p>
                <hr className='hr-underline' />
            </NavLink>
            <NavLink to='/contact' className='nav-link'>
                <p>CONTACT</p>
                <hr className='hr-underline' />
            </NavLink>
        </ul>

        <div className='rightbar-section'>
            <img onClick={() => setShowSearch(true)} src={assets.search_icon} className='search-icon' alt="search" />

            <div className='profile-menu-container'>
                    <Link to={'/login'}><img src={assets.profile_icon} className='profile-icon' alt="profile" /></Link>
                    <div className='dropdown-menu'>
                        <div className='dropdown-inner'>
                            <p className='dropdown-link'>My Profile</p>
                            <p className='dropdown-link'>Orders</p>
                            <p className='dropdown-link'>Logout</p>
                        </div>
                    </div>
            </div>

        <Link to='/cart' className='cart-container'>
            <img src={assets.cart_icon} className='cart-icon' alt='cart' />
            <p className='cart-number'>{getCartCount()}</p>
        </Link>

        <img onClick={() => setVisible(true)} src={assets.menu_icon} alt='menuicon' className='menu-icon' />

        </div>

        {/* Sidebar menu for small screens */}
        <div className={`menu-sidebar ${visible ? "sidebar-open" : "sidebar-closed"}` }>
            <div className='menuicon-display'>
                <div onClick={() => setVisible(false)} className='menu-display'>
                    <img src={assets.dropdown_icon} alt='dropdown-icon' className='dropdown-icon' />
                    <p>Back</p>
                </div>
                <NavLink onClick={() => setVisible(false)} className={({ isActive }) => isActive ? 'menu-icon-nav active' : 'menu-icon-nav'} to='/'>HOME</NavLink>
                <NavLink onClick={() => setVisible(false)}  className={({ isActive }) => isActive ? 'menu-icon-nav active' : 'menu-icon-nav'} to='/gadgets'>GADGETS</NavLink>
                <NavLink onClick={() => setVisible(false)} className={({ isActive }) => isActive ? 'menu-icon-nav active' : 'menu-icon-nav'} to='/about'>ABOUT</NavLink>
                <NavLink onClick={() => setVisible(false)} className={({ isActive }) => isActive ? 'menu-icon-nav active' : 'menu-icon-nav'} to='/contact'>CONTACT</NavLink>
            </div>
        </div>
    </div>


  )


}

export default Navbar
