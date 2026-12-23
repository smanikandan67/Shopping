import  { useState } from 'react'
import TextField from '@mui/material/TextField';
import './AddProduct.css'
import Button from '@mui/material/Button';
import axios from 'axios'
const Addproduct = () => {
    const [Product,setProduct]=useState(
        {
            Name:sessionStorage.getItem("Name") || "",
            category:sessionStorage.getItem("category") || "",
            price:sessionStorage.getItem("price") || "",
            discountedprice:sessionStorage.getItem("discountedprice") || "",
            offerpercentage:sessionStorage.getItem("offerpercentage") || "",
            rating:sessionStorage.getItem("rating") || "",
            ratinguser:sessionStorage.getItem("ratinguser") || "",
            image:sessionStorage.getItem("image") || "",
            description:sessionStorage.getItem("discription") || "",
            stock:sessionStorage.getItem("stock") || ""
        }
    )
    const handlechange=(e)=>{
        setProduct({...Product,[e.target.name]:e.target.value})
        sessionStorage.setItem(e.target.name,e.target.value)
        console.log(Product)
    }
    const handlesubmit=()=>{
        axios.post('https://shopping-backend-tae1.onrender.com',Product)
        .catch(err=>console.log(err))
    }
  return (
    <>
    <div className='textfield'>
        <TextField onChange={handlechange} name='Name' value={Product.Name} label="Product Name"/>
        <TextField onChange={handlechange} name='category' value={Product.category} label="Category"/>
        <TextField onChange={handlechange} name='price' value={Product.price} label="Price"/>
        <TextField onChange={handlechange} name='discountedprice' value={Product.discountedprice} label="DiscountedPrice"/>
        <TextField onChange={handlechange} name='offerpercentage' value={Product.offerpercentage} label="OfferPercentage"/>
    </div>
    <div className='textfield'>
        <TextField onChange={handlechange} name='rating' value={Product.rating} label="Rating"/>
        <TextField onChange={handlechange} name='ratinguser' value={Product.ratinguser} label="RatingUser"/>
        <TextField onChange={handlechange} name='image' value={Product.image} label="Image"/>
        <TextField onChange={handlechange} name='description' value={Product.discription} label="Discription"/>
        <TextField onChange={handlechange} name='stock' value={Product.stock} label="Stock"/>
    </div>
    <div className='buttontextfield'>
        <Button variant='contained' onClick={handlesubmit}>Add Product</Button>
    </div>
    </>
  )
}

export default Addproduct