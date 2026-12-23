
import React, { useState } from 'react';
import './Header.css';
import {  FiSearch, FiShoppingCart, FiUser } from 'react-icons/fi';
import { useNavigate, Link } from 'react-router-dom';

const Header = () => {

  const navigate = useNavigate();

  const [search, setSearch] = useState(false);
  const [searchText, setSearchText] = useState('');

  const handleSearch = () => {
    if (searchText.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchText)}`);
      setSearch(false);
    }
  };

  return (
    <div>

      {/* eslint-disable-next-line jsx-a11y/no-distracting-elements */}
<marquee>
  Welcome to Shopping Zone! Latest Collections Available Here!
</marquee>

      <div className='header_container'>

        <div className='header_logo'>
          <img
            height="60px"
            src="https://cdn.cartpe.in/images/store_logo_sm/69906fd20664a.jpeg"
            alt="Shopping Zone Logo"
          />
        </div>

        <div className='header-items'>
          <Link to='/'>Home</Link>&nbsp;&nbsp;
          <Link to='/shop'>shop</Link>&nbsp;&nbsp;
          <Link to='/category'>category</Link>&nbsp;&nbsp;
        </div>

        <div className='header_icon'>

          {search && (
            <input
              type="text"
              placeholder="Search products..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSearch();
              }}
            />
          )}

          <FiSearch
            onClick={() => {
              if (search && searchText.trim()) {
                handleSearch();
              } else {
                setSearch(!search);
              }
            }}
            style={{ cursor: 'pointer' }}
          /> &nbsp;&nbsp;

          <FiUser
            onClick={() => navigate('/login')}
            style={{ cursor: 'pointer' }}
          /> &nbsp;&nbsp;
          <FiShoppingCart
  onClick={() => navigate('/AddCart')}
  style={{ cursor: 'pointer' }}
/> &nbsp;&nbsp; 

          <Link
            style={{
              color: "white",
              textDecoration: "none",
              fontSize: "17px",
              fontWeight: "900"
            }}
            to='/Addproduct'
          >+</Link>

        </div>

      </div>
    </div>
  )
}

export default Header
