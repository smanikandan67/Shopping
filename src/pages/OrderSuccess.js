import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './OrderSuccess.css';

const OrderSuccess = () => {

  const navigate = useNavigate();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const data = JSON.parse(
      localStorage.getItem('currentOrder')
    );

    setOrder(data);
  }, []);

  if (!order) {
    return (
      <div className="success-container">
        <h2>No Order Details Found</h2>
        <button onClick={() => navigate('/shop')}>
          CONTINUE SHOPPING
        </button>
      </div>
    );
  }

  return (
    <div className="success-container">
      <div className="success-icon">✓</div>
      <h1>Order Confirmed!</h1>
      <h2>Thank You for Shopping!</h2>
      <p>Your order has been placed successfully.</p>
      <div className="order-details">
        <h2>Order Details</h2>
        <p>Order Date: {order.orderDate}</p>
        {order.products.map((item, index) => (
          <div className="ordered-product" key={item._id || index}>
            <img src={item.image} alt={item.Name} />
            <div>
              <h3>{item.Name}</h3>
              <p>
                Price: ₹{item.discountedprice || item.price}
              </p>
              <p>
                Quantity: {item.quantity || 1}
              </p>
              <h3>
                Subtotal: ₹{
                  Number(item.discountedprice || item.price) *
                  (item.quantity || 1)
                }
              </h3>
            </div>
          </div>
        ))}
        <h2 className="order-total">
          Total Amount: ₹{order.total.toFixed(2)}
        </h2>
      </div>
      <button onClick={() => navigate('/shop')}>
        CONTINUE SHOPPING
      </button>

    </div>
  )
}

export default OrderSuccess