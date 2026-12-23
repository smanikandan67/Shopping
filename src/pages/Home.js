import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Home.css'

const trendingCategories = [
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
    }
]
const Home = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState([])

   useEffect(() => {
    axios.get('https://shopping-backend-tae1.onrender.com/addproducts')
      .then(res => {
        setProducts(res.data.slice(0, 8));
      })
      .catch(err => console.log(err));
  }, [])

  return (
    <div className="home-container">

      <h1>Trending Categories</h1>

      <div className="trending-grid">
        {trendingCategories.map((item, index) => (
          <div className="trending-card" key={index}
          onClick={() =>
              navigate(`/Shop?category=${encodeURIComponent(item.name)}`)
            }
            style={{ cursor: 'pointer' }}>
            <div className="trending-image">
              <img src={item.image} alt={item.name} />
            </div>
            <p>{item.name}</p>
          </div>
        ))}
      </div>
      <div className="view-all">
  <Link to="/Category">
    <button>View All</button>
  </Link>
</div>
      <h2>Trending Products</h2>
      <div className="trending-products">
        {products.map(item => (
          <div key={item._id} className="product-card">
            <img src={item.image} alt={item.Name} />
            <h3>{item.Name}</h3>
            <p>₹{item.discountedprice}</p>
          </div>
        ))}
      </div>
       <div className="view-all">
  <Link to="/Shop">
    <button>View All</button>
  </Link>
</div>
    </div>
  )
}

export default Home