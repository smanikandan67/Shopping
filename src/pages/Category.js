import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Category.css';
const Category = () => {
const navigate = useNavigate();
  const categories = [
    {
      name: "Wallet",
      image: "https://cdn.cartpe.in/images/category_image_sm/6a2bd28384d08.png"
    },
    {
      name: "Women's Shoes",
      image: "https://cdn.cartpe.in/images/category_image_sm/6a2bdc34209e5.png"
    },
    {
      name: "Men's Shoe",
      image: "https://cdn.cartpe.in/images/category_image_sm/6a2bb5e1c16b3.png"
    },
    {
      name: "Premium Sunglass",
      image: "https://cdn.cartpe.in/images/category_image_sm/6a2b9b38c03fd.png"
    },
    {
      name: "Shorts",
      image: "https://cdn.cartpe.in/images/category_image_sm/6a2c026c6a5ec.png"
    },
    {
      name: "Sweatshirt",
      image: "https://cdn.cartpe.in/images/category_image_sm/6a2ba1e99ae2f.png"
    },
    {
      name: "Hoodies",
      image: "https://cdn.cartpe.in/images/category_image_sm/6a2bce20552eb.png"
    },
    {
      name: "Trousers",
      image: "https://cdn.cartpe.in/images/category_image_sm/6a2bd6648d04c.png"
    },
    {
      name:"Watches For Her",
      image: "https://cdn.cartpe.in/images/category_image_sm/6a2bd9f92b575.png"
    },
    {
      name:"Cargos",
      image: "https://cdn.cartpe.in/images/category_image_sm/6a2bdba493c00.png"
    },
    {
      name:"Premium Track Suits",
      image: "https://cdn.cartpe.in/images/category_image_sm/6a2bd63834623.png"
    },{
      name:"Track Pants",
      image: "https://cdn.cartpe.in/images/category_image_sm/6a2bcdaa8470b.png"
    },
    {
      name:"Shirts",
      image: "https://cdn.cartpe.in/images/category_image_sm/6a2bc8f274a9d.png"
    },
    {
      name:"T-Shirts",
      image: "https://cdn.cartpe.in/images/category_image_sm/6a2bc796a71ed.png"
    },
    {
      name:"Cap",
      image:"https://cdn.cartpe.in/images/category_image_sm/6a2bdaa43f991.png"
    },
    {
      name:"Ladies Watch",
      image:"https://cdn.cartpe.in/images/category_image_sm/6ab3673ebd41d.jpg"
    },
    {
      name: "Ladies Sunglasses",
      image: "https://cdn.cartpe.in/images/category_image_sm/6877d9a2585d8.jpeg"
    },
    {
      name:"Hand Bags",
      image:"https://cdn.cartpe.in/images/category_image_sm/6a2bcfbbde64d.png"
    },{
      name:"Belts",
      image:"https://cdn.cartpe.in/images/category_image_sm/6a2bd5b782368.png"
    },
    {
      name:"Luxury Watch Collection",
      image:"https://cdn.cartpe.in/images/category_image_sm/6a2bd424a2894.png"
    }
  ]
  return (
    <div className="category-container">
      <h1>Shop by Category</h1>
      <div className="category-grid">
        {categories.map((item, index) => (
          <div
            className="category-card"
            key={index}
            onClick={() =>
              navigate(`/Shop?category=${encodeURIComponent(item.name)}`)
            }
            style={{ cursor: 'pointer' }}>
            <div className="image-container">
              <img src={item.image} alt={item.name} />
            </div>
            <p>{item.name}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
export default Category
