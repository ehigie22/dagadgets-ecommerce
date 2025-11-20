import { createContext, useState,useEffect } from "react";
import { products } from "../assets/assets";
import { useNavigate } from "react-router-dom";

export const ShopContext = createContext()

const ShopContextProvider = (props) => {

    const currency = '₦'
    const delivery_fee = 10
    const [search, setSearch] = useState("")
    const [showSearch, setShowSearch] = useState(false)
    const [cartItems, setCartItems] = useState({})
    const navigate = useNavigate()


    const addToCart = (itemId) => {
        setCartItems(prev => ({
            ...prev,
            [itemId]: (prev[itemId] || 0) + 1
        }))
    }

    const getCartCount = () => {
        let total = 0
        for (let id in cartItems) {
            total += cartItems[id]
        }
        return total
    }

    

    const updateQuantity = async (itemId, quantity) => {
        let cartData = structuredClone(cartItems)

        cartData[itemId] = quantity

        setCartItems(cartData)
    }

    const getCartAmount =  () => {
        let totalAmount = 0

        for (const id in cartItems) {
            const product = products.find(product => product._id === id)
            if(product) {
                totalAmount += product.price * cartItems[id]
            }
        }
        return totalAmount
    }

    const value = {
        products, currency, delivery_fee,
        search, setSearch, showSearch, setShowSearch,
        cartItems, addToCart,
        getCartCount, updateQuantity,
        getCartAmount, navigate
    }

    return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    )
}
export default ShopContextProvider