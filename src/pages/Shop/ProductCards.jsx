/* eslint-disable react/prop-types */
import React, { useState } from "react";
import { Link } from "react-router-dom";
import Rating from "../../components/Sidebar/rating";

const ProductCards = ({ products, GridList, addToCartt }) => {
  // console.log(products.map(val => console.log(val.id)))

  const addToCart = (product) => {
    const existingCart = JSON.parse(localStorage.getItem("cart")) || [];
    const existingItem = existingCart.find((item) => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1; // Tăng số lượng nếu sản phẩm đã có trong giỏ
    } else {
      existingCart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(existingCart));
    alert(`${product.name} has been added to the cart!`);
  };

  const functions = (x) => {
    addToCart(x),
    addToCartt(x)

  }

  return (
    <div
      className={`shop-product-wrap row ${
        GridList ? "grid" : "list"
      }`}
    >
      {products.map((product, i) => (
        <div className="col-lg-4 col-md-6 col-12" key={i}>
          <div className="product-item" style={{borderRadius: '10px'}}>
            <div className="product-thumb">
              <div className="pro-thumb" style={{height:'200px', display:'flex', alignItems:'center'}}>
                <img src={`${product.img}`} alt={`${product.img}`} style={{padding:'24px'}}/>
              </div>
              <div className="product-action-link">
                <Link to={`/shop/${product.id}`}>
                  <i className="icofont-eye"></i>
                </Link>
                <a href="#">
                  <i className="icofont-heart"></i>
                </a>
                <Link to="/cart-page">
                  <i className="icofont-cart-alt"></i>
                </Link>

                
                
              </div>
            </div>
            <div style={{display:'flex', flexDirection:'column', marginTop: '10px'}}>
            <h6 style={{height: '50px', display:'flex', alignItems:'center'}}>
                <Link to={`/shop/${product.id}`}>{product.name}</Link>
              </h6>
              <p className="productRating" style={{fontWeight:'bolder', color:'#dd7f33'}}>
                5.0 <Rating />
              </p>
              <div className="d-flex justify-content-between">
                <h6 style={{fontSize:'24px', marginTop:'4px'}}>$ {product.price}</h6>
                <button onClick={() => functions(product)} className="lab-btn" style={{padding:'10px'}}>
                  <span>Add To Cart</span>
                </button>
              </div>
            </div>
          </div>
          <div className="product-list-item">
            <div className="product-thumb">
              <div className="pro-thumb">
                <img src={`${product.img}`} alt={`${product.imgAlt}`} />
              </div>
              <div className="product-action-link">
                <a href="#">
                  <i className="icofont-eye"></i>
                </a>
                <a href="#">
                  <i className="icofont-heart"></i>
                </a>
                <a href="#">
                  <i className="icofont-cart-alt"></i>
                </a>
              </div>
            </div>
            <div className="product-content">
            <Link to={`/shop/${product.id}`}>{product.name}</Link>
              <p className="productRating" style={{fontWeight:'bolder', color:'#dd7f33'}}>
                5.0 <Rating />
              </p>
              <h6>${product.price}</h6>
              <p>{product.seller}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductCards;
