import React, { useState } from 'react'
import { useContext, useEffect } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets'
import { useLocation } from 'react-router-dom'

const SearchBar = () => {

    const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContext)
    const [visible, setVisible] = useState(false)
    const location = useLocation()

    useEffect(() => {
        if (location.pathname.includes('gadgets')) {
            setVisible(true)
        } else {
            setVisible(false)
        }
    }, [location])
  return showSearch && visible ?  (
    <div className='search-bar'>
        <div className='search-bar-inner'>
            <input value={search} onChange={(e) => setSearch(e.target.value)} className='search-input' type="text" placeholder='Search' />
            <img className='search-icon' src={assets.search_icon} alt="" />
        </div>
      <img onClick={() => setShowSearch(false)} className='cross-icon' src={assets.cross_icon} alt="" />
    </div>
  ) : null
}

export default SearchBar
