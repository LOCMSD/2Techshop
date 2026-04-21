/* eslint-disable react/prop-types */
import './ProductDisplay.css'

import { Link } from "react-router-dom";
import Rating from "../../components/Sidebar/rating";

const ProductCardsCustom = ({ products, GridList }) => {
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


  return (
    <div
      className={`shop-product-wrap widget row d-flex ${
        GridList ? "grid" : "list"
      }`}
      style={{backgroundColor:'white', margin:'0', padding:'20px', borderRadius:'10px'}}
    >
      {products.map((product, i) => (
        <div className="col-lg-3 col-md-6 col-12" key={i}>
          <div className="product-item" style={{borderRadius: '10px', margin:'10px 0'}}>
            <div className="product-thumb">
              <div className="pro-thumb" style={{padding:'24px'}}>
                <img src={`${product.img}`} alt={`${product.img}`} />
                <p className='pro-thumb-p'>
                  <img className='pro-thumb-p-img' style={{width:'20px'}} src="https://cdn.tgdd.vn/2020/10/content/icon3-50x50.png" alt="" />
                  Trả chậm 3 tháng
                </p>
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
            <div>
              <h6 style={{height: '40px', display:'flex', alignItems:'start'}}>
                <Link to={`/shop/${product.id}`}>{product.name}</Link>
              </h6>
              <p className="productRating" style={{fontWeight:'bolder', color:'#dd7f33'}}>
                5.0 <Rating />
              </p>
              <div className="d-flex justify-content-between">
                <h6 style={{fontSize:'24px', marginTop:'4px'}}>$ {product.price}</h6>
                <button onClick={() => addToCart(product)} className="lab-btn" style={{padding:'6px'}}>
                  <span>Add To Cart</span>
                </button>
              </div>
            </div>
          </div>
          <div className="product-list-item">
            <div className="product-thumb">
              <div className="pro-thumb" style={{display:'flex', justifyContent:'center'}}>
                <img style={{height:'240px', width:'240px'}} src={`${product.img}`} alt={`${product.imgAlt}`} />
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
              <Link style={{fontSize:'24px'}} to={`/shop/${product.id}`}>{product.name}</Link>
              <p className="productRating">
                <Rating />
              </p>
              <h6>${product.price}</h6>
              <p style={{display:'flex', gap:'5px'}}><p style={{color:'#1164ab', fontWeight:'bolder'}}>Brand:</p> {product.seller}</p>
              <p>{product.description}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductCardsCustom;
