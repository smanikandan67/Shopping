
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import './AddCart.css'

const AddCart = () => {
  const navigate = useNavigate()
  const [cart, setCart] = useState([])

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('cart')) || []
    setCart(data)
  }, [])

  const updateCart = (updatedCart) => {
    setCart(updatedCart)
    localStorage.setItem('cart', JSON.stringify(updatedCart))
  }

  const removeItem = (id) => {
    const updatedCart = cart.filter(item => item._id !== id)
    updateCart(updatedCart)
  }

  const increaseQty = (id) => {
    const updatedCart = cart.map(item =>
      item._id === id
        ? { ...item, quantity: (item.quantity || 1) + 1 }
        : item
    )
    updateCart(updatedCart)
  }

  const decreaseQty = (id) => {
    const updatedCart = cart.map(item =>
      item._id === id
        ? { ...item, quantity: Math.max(1, (item.quantity || 1) - 1) }
        : item
    )
    updateCart(updatedCart)
  }
  const total = cart.reduce(
    (sum, item) =>
      sum + Number(item.discountedprice || item.price || 0) *
      (item.quantity || 1),
    0
  )
const placeOrder = () => {
  if (cart.length === 0) return
  const orderDetails = {
    products: cart,
    total: total,
    orderDate: new Date().toLocaleString()
  }
  localStorage.setItem(
    'currentOrder',
    JSON.stringify(orderDetails)
  )
  localStorage.removeItem('cart');
  navigate('/ordersuccess');
}
  return (
    <div className="cart-container">
      <h2>Shopping Cart</h2>
      {cart.length === 0 ? (
        <h3>Your Cart is Empty</h3>
      ) : (
        <>
          {cart.map(item => (
            <div className="cart-item" key={item._id}>
              <img src={item.image} alt={item.Name} />
              <div className="cart-product-details">
                <h3>{item.Name}</h3>
                <h3>₹{item.discountedprice || item.price}</h3>
                <div className="quantity-box">
                  <button onClick={() => decreaseQty(item._id)}>-</button>
                  <span>{item.quantity || 1}</span>
                  <button onClick={() => increaseQty(item._id)}>+</button>
                </div>
                <button className="remove-button" onClick={() => removeItem(item._id)}>REMOVE</button>
              </div>
            </div>
          ))}
          <div className="cart-summary">
            <h3>Order Summary</h3>
            <p>
              Item
              <span>{cart.reduce((sum, item) => sum + (item.quantity || 1), 0)}</span>
            </p>
            <p>
              Cart Total
              <span>₹{total.toFixed(2)}</span>
            </p>
            <p>
              Shipping Charge
              <span>Free</span>
            </p>
            <p>
              COD Charge
              <span>Free</span>
            </p>
            <hr />
            <h2>
              Total
              <span>₹{total.toFixed(2)}</span>
            </h2>
            <button className="place-order-button" onClick={placeOrder}>PLACE ORDER</button>
          </div>
        </>
      )}
    </div>
  )
}

export default AddCart
