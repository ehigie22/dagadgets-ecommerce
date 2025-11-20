import p_img1 from "./p_img1.jpg"
import p_img2 from "./p_img2.jpg"
import p_img3 from "./p_img3.jpg"
import p_img4 from "./p_img4.jpg"
import p_img5 from "./p_img5.jpg"
import p_img6 from "./p_img6.jpg"
import p_img7 from "./p_img7.jpg"
import p_img8 from "./p_img8.jpg"
import p_img9 from "./p_img9.jpg"
import p_img10 from "./p_img10.jpg"
import p_img11 from "./p_img11.jpg"
import p_img12 from "./p_img12.jpg"
import p_img13 from "./p_img13.jpg"
import p_img14 from "./p_img14.jpg"
import p_img15 from "./p_img15.jpg"
import p_img16 from "./p_img16.jpg"
import p_img17 from "./p_img17.jpg"
import p_img18 from "./p_img18.jpg"

import DaKingsGadgets_logo from "./DaKingsGadgets_logo.png"
import hero_img from "./hero_img.jpg"
import bin_icon from "./bin_icon.png"
import cart_icon from "./cart_icon.png"
import cross_icon from "./cross_icon.png"
import dropdown_icon from "./dropdown_icon.png"
import exchange_icon from "./exchange_icon.png"
import menu_icon from "./menu_icon.png"
import quality_icon from "./quality_icon.png"
import razorpay_logo from "./razorpay_logo.png"
import search_icon from "./search_icon.png"
import star_icon from "./star_icon.png"
import star_dull_icon from "./star_dull_icon.png"
import stripe_logo from "./stripe_logo.png"
import support_img from "./support_img.png"
import profile_icon from "./profile_icon.png"
import about_img from "./about_img.jpg"
import contact_img from  "./contact_img.jpg"

export const assets = {
    DaKingsGadgets_logo,
    hero_img,
    bin_icon,
    cart_icon,
    cross_icon,
    contact_img,
    dropdown_icon,
    exchange_icon,
    menu_icon,
    quality_icon,
    razorpay_logo,
    search_icon,
    star_icon,
    star_dull_icon,
    stripe_logo,
    support_img,
    profile_icon,
    about_img

}

export const products = [
    {
        _id: "p001",
        name: "Apple iphone 12",
        description: "Premium flagship smartphone with A16 Bionic chip, pro camera system, Super Retina XDR display.",
        price: 350000,
        image: [p_img1],
        category: "Smartphones",
        subCategory: "Iphone",
        colors: ["Black", "Silver", "Gold"],
        date: Date.now(),
        bestSeller: true
        
    },
        {
        _id: "p002",
        name: "Wireless Headset",
        description: "Industry-leading noise cancelling headphones with premium sound quality and long battery life.",
        price: 50000,
        image: [p_img2],
        category: "Headphones",
        subCategory: "Wireless & Bluetooth",
        colors: ["Black", "White"],
        date: Date.now(),
        bestSeller: true
        
    },        
    {
        _id: "p003",
        name: "MacBook, Apple watch, Iphone Xsmas",
        description: "Ultra-thin powerful laptop equipped with Apple M2 chip, ideal for performance and portability.",
        price: 1300000,
        image: [p_img3],
        category: "Laptops",
        subCategory: "MacBook",
        storageOptions: ["256GB", "512GB", "1TB"],
        date: Date.now(),
        bestSeller: false
        
    },
    {
        _id: "p004",
        name: "Wireless Headset",
        description: "Industry-leading noise cancelling headphones with premium sound quality and long battery life.",
        price: 50000,
        image: [p_img4],
        category: "Headphones",
        subCategory: "Wireless & Bluetooth",
        colors: ["Black", "White"],
        date: Date.now(),
        bestSeller: true
        
    },  
    {
        _id: "p005",
        name: "MacBook Air",
        description: "Ultra-thin powerful laptop equipped with Apple M2 chip, ideal for performance and portability.",
        price: 1000000,
        image: [p_img5],
        category: "Laptops",
        subCategory: "MacBook",
        storageOptions: ["256GB", "512GB", "1TB"],
        date: Date.now(),
        bestSeller: false
        
    }, 
    {
        _id: "p006",
        name: "Wireless Headset",
        description: "Industry-leading noise cancelling headphones with premium sound quality and long battery life.",
        price: 100000,
        image: [p_img6],
        category: "Headphones",
        subCategory: "Wireless & Bluetooth",
        colors: ["Black", "White"],
        date: Date.now(),
        bestSeller: true
        
    },    
    {
        _id: "p007",
        name: "Lenovo",
        description: "Ultra-thin powerful laptop equipped with Apple M2 chip, ideal for performance and portability.",
        price: 900000,
        image: [p_img7],
        category: "Laptops",
        subCategory: "MackBook",
        storageOptions: ["256GB", "512GB", "1TB"],
        date: Date.now(),
        bestSeller: false
        
    }, 
    {
        _id: "p008",
        name: "Apple iphone 13 pro max",
        description: "Premium flagship smartphone with A16 Bionic chip, pro camera system, Super Retina XDR display.",
        price: 350000,
        image: [p_img8],
        category: "Smartphones",
        subCategory: "Iphone",
        colors: ["Black", "Silver", "Gold"],
        date: Date.now(),
        bestSeller: true
        
    },
    {
        _id: "p009",
        name: "Dell",
        description: "Ultra-thin powerful laptop equipped with Apple M2 chip, ideal for performance and portability.",
        price: 380000,
        image: [p_img9],
        category: "Laptops",
        subCategory: "Dell",
        storageOptions: ["256GB", "512GB", "1TB"],
        date: Date.now(),
        bestSeller: false
        
    }, 
    {
        _id: "p010",
        name: "Wireless Headset",
        description: "Industry-leading noise cancelling headphones with premium sound quality and long battery life.",
        price: 100000,
        image: [p_img10],
        category: "Headphones",
        subCategory: "Wireless & Bluetooth",
        colors: ["Black", "White"],
        date: Date.now(),
        bestSeller: true
        
    },    
    {
        _id: "p011",
        name: "Apple iphone 12",
        description: "Premium flagship smartphone with A16 Bionic chip, pro camera system, Super Retina XDR display.",
        price: 350000,
        image: [p_img11],
        category: "Smartphones",
        subCategory: "Iphone",
        colors: ["Black", "Silver", "Gold"],
        date: Date.now(),
        bestSeller: true
        
    },
    {
        _id: "p012",
        name: "MacBook",
        description: "Ultra-thin powerful laptop equipped with Apple M2 chip, ideal for performance and portability.",
        price: 900000,
        image: [p_img12],
        category: "Laptops",
        subCategory: "MacBook",
        storageOptions: ["256GB", "512GB", "1TB"],
        date: Date.now(),
        bestSeller: false
        
    },  
    {
        _id: "p013",
        name: "Apple iphone 12",
        description: "Premium flagship smartphone with A16 Bionic chip, pro camera system, Super Retina XDR display.",
        price: 350000,
        image: [p_img13],
        category: "Smartphones",
        subCategory: "Iphone",
        colors: ["Black", "Silver", "Gold"],
        date: Date.now(),
        bestseller: true
        
    },
    {
        _id: "p014",
        name: "Apple iphone 12",
        description: "Premium flagship smartphone with A16 Bionic chip, pro camera system, Super Retina XDR display.",
        price: 350000,
        image: [p_img14],
        category: "Smartphone",
        subCategory: "Iphone",
        colors: ["Black", "Silver", "Gold"],
        date: Date.now(),
        bestSeller: true
        
    },
        {
        _id: "p015",
        name: "MacBook",
        description: "Ultra-thin powerful laptop equipped with Apple M2 chip, ideal for performance and portability.",
        price: 900000,
        image: [p_img15],
        category: "Laptops",
        subCategory: "MacBook",
        storageOptions: ["256GB", "512GB", "1TB"],
        date: Date.now(),
        bestSeller: false
        
    }, 
    {
        _id: "p016",
        name: "Wireless Headset",
        description: "Industry-leading noise cancelling headphones with premium sound quality and long battery life.",
        price: 50000,
        image: [p_img16],
        category: "Headphones",
        subCategory: "Wireless & Bluetooth",
        colors: ["Black", "White"],
        date: Date.now(),
        bestSeller: true
        
    }, 
    {
        _id: "p017",
        name: "Apple iphone 12",
        description: "Premium flagship smartphone with A16 Bionic chip, pro camera system, Super Retina XDR display.",
        price: 350000,
        image: [p_img17],
        category: "Smartphones",
        subCategory: "Iphone",
        colors: ["Black", "Silver", "Gold"],
        date: Date.now(),
        bestSeller: true
        
    },
    {
        _id: "p018",
        name: "Wireless Headset",
        description: "Industry-leading noise cancelling headphones with premium sound quality and long battery life.",
        price: 50000,
        image: [p_img18],
        category: "Headphones",
        subCategory: "Wireless & Bluetooth",
        colors: ["Black", "White"],
        date: Date.now(),
        bestSeller: true
        
    }, 
]