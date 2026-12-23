
import React, { useEffect, useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import './Shop.css'

const categoryList = [
  "Wallet", "Women's Shoes", "Men's Shoe",
  "Premium Sunglass", "Shorts", "Sweatshirt",
  "Hoodies", "Trousers", "Watches For Her",
  "Cargos", "Premium Track Suits", "Track Pants",
  "Shirts", "T-Shirts", "Cap", "Ladies Watch",
  "Ladies Sunglasses", "Hand Bags", "Belts",
  "Luxury Watch Collection"
]

const Shop = () => {
  const navigate = useNavigate()
  const [products, setProducts] = useState([])
  const [searchParams, setSearchParams] = useSearchParams()

  const [search, setSearch] = useState(
    searchParams.get('search') || '')

  const category = searchParams.get('category') || ''
  const [maxPrice, setMaxPrice] = useState(20000)

  useEffect(() => {
    setSearch(searchParams.get('search') || '')
  }, [searchParams])

  useEffect(() => {
    fetch('https://shopping-backend-tae1.onrender.com/addproducts')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.log(err))
  }, [])

  const handleCategory = (item) => {
    const params = Object.fromEntries(searchParams)

    if (category === item) {
      delete params.category
    } else {
      params.category = item
    }

    setSearchParams(params)
  }

  const filteredProducts = products.filter(item =>
    (!category ||
      item.category?.toLowerCase() === category.toLowerCase()) &&
    item.Name?.toLowerCase().includes(search.toLowerCase()) &&
    Number(item.discountedprice || item.price || 0) <= maxPrice
  )
const addToCart = (item) => {
  let cart = JSON.parse(localStorage.getItem('cart')) || []
  const existing = cart.find(product => product._id === item._id)
  if (existing) {
    existing.quantity += 1
  } else {
    cart.push({ ...item, quantity: 1 })
  }
  localStorage.setItem('cart', JSON.stringify(cart))

}
const buyNow = (item) => {
  const selectedProduct = {
    ...item,
    quantity: 1
  }
  localStorage.setItem(
    'cart',
    JSON.stringify([selectedProduct])
  )
  navigate('/Cart')
}
  return (
    <div className="shop-page">
      <div className="shop-filter">
        <h2>FILTER</h2>
        <h3>CATEGORIES</h3>
        {categoryList.map((item, index) => (
          <label className="filter-option" key={index}>
            <input
              type="checkbox"
              checked={category === item}
              onChange={() => handleCategory(item)}
            />
            {item}
          </label>
        ))}
        <h3>PRICE</h3>

        <input
          type="range"
          min="0"
          max="20000"
          value={maxPrice}
          onChange={e => setMaxPrice(Number(e.target.value))}
        />

        <p>₹0 to ₹{maxPrice}</p>

      </div>

      <div className="shop-products">

        <div className="shop-top">

          <input
            type="text"
            placeholder="Search product"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <h3>{filteredProducts.length} Products</h3>

        </div>

        <div className="product-grid">

          {filteredProducts.map((item, index) => (

            <div className="product-card" key={item._id || index}>

              <div className="product-image">

                <img
                  src={item.image}
                  alt={item.Name || 'Product'}
                />

                <span className="offer-tag">
                  {item.offerpercentage}% OFF
                </span>

              </div>

              <div className="product-info">

                <h3>{item.Name}</h3>

                <p>{item.category}</p>

                <strong>₹{item.discountedprice}</strong>&nbsp;

                <del>₹{item.price}</del>

                <p>⭐ {item.rating} ({item.ratinguser})</p>

                <p>{item.description}</p>

                <p>Stock: {item.stock}</p>

                  <button
                  className="add-cart-button"
                  onClick={() => addToCart(item)}
                >
                  Add to Cart
                </button>

                <button
                  className="buy-button"
                  onClick={() => buyNow(item)}
                >
                  Buy Now
                </button>

              </div>

            </div>

          ))}

        </div>

        {filteredProducts.length === 0 && (
          <h2>No Products Found</h2>
        )}

      </div>

    </div>
  )
}
export default Shop