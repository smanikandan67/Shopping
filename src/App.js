import React from 'react'
import Header from './Header'
import './App.css'
import { Routes, Route } from 'react-router-dom';
import OrderSuccess from './pages/OrderSuccess';
import Home from './pages/Home';
import Category from './pages/Category';
import Shop from './pages/Shop';
import AddProduct from './pages/AddProduct';
import Login from './Login';
import Footer from './Footer'
import AddCart from './pages/AddCart'
const App = () => {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Category" element={<Category />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/Addproduct" element={<AddProduct />} />
        <Route path="/login" element={<Login />} />
             <Route path="/addcart" element={<AddCart />} />
            <Route path="/Cart" element={<AddCart />} />
            <Route path="/ordersuccess" element={<OrderSuccess />} />
              </Routes>
      <Footer />
    </>
  )
}

export default App
