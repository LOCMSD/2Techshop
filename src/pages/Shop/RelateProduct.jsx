/* eslint-disable react/prop-types */
// RelateProducts.js
import React from 'react';
import ProductCardsCustom from './ProductCardsCustom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Link } from "react-router-dom";

import Rating from '../../components/Sidebar/rating';


const RelateProducts = ({ products, currentProduct }) => {
  // Lọc sản phẩm tương tự dựa trên danh mục
  const similarProducts = products.filter(
    (product) => product.category === currentProduct.category && product.id !== currentProduct.id
  );

  const limitedProducts = similarProducts.slice(0, 8);

  return (
    <div>
      {/* {similarProducts.length > 0 ? (
        <ProductCardsCustom products={limitedProducts} GridList={true} />
      ) : (
        <p>Không có sản phẩm tương tự.</p>
      )} */}

      {similarProducts.length > 0 ? (
        <Swiper
          slidesPerView={4}
          spaceBetween={20}
        
          className="mySwiper"
          style={{ padding:'20px 30px'}}
          breakpoints={{
            0: {
                width: 0,
                slidesPerView: 2,
            },
            768: {
                width: 768,
                slidesPerView: 3,
            },
            1200: {
                width: 1200,
                slidesPerView: 4,
            },
        }}
        >
          {limitedProducts.map((product,i) => (
            <SwiperSlide key={i} style={{borderRadius:'10px'}}>
              <div className="product-item" >
                <div className="product-thumb">
                  <div className="pro-thumb" >
                  <Link to={`/shop/${product.id}`}>
                    <img src={`${product.img}`} alt={`${product.img}`} />
                  </Link>
                    <p className='pro-thumb-p'>
                      <img className='pro-thumb-p-img' style={{width:'20px'}} src="https://cdn.tgdd.vn/2020/10/content/icon3-50x50.png" alt="" />
                      Trả chậm 3 tháng
                    </p>
                  </div>
        
                </div>
                <div style={{display:'flex', flexDirection:'column', alignItems:'start'}}>
                  <h6 style={{height: '40px', display:'flex', marginTop:'5px'}}>
                    <Link to={`/shop/${product.id}`}>{product.name}</Link>
                  </h6>
                  <p className="productRating" style={{fontWeight:'bolder', color:'#dd7f33', width:'140px'}}>
                    5.0 <Rating />
                  </p>
                  <div className="d-flex justify-content-between w-100">
                    <h6 style={{fontSize:'24px', marginTop:'4px'}}>$ {product.price}</h6>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
          
        </Swiper>
      ) : (
        <p>Không có sản phẩm tương tự.</p>
      )}

      {/* {similarProducts.length > 0 ? (
        similarProducts.map((product) => (
          // <ProductCardsCustom key={product.id} product={product} />
          <h1 key={product.id}>{product.name}</h1>
        ))
      ) : (
        <p>Không có sản phẩm tương tự.</p>
      )} */}
    </div>
  );
};

export default RelateProducts;