import React from "react";
import { Component, Fragment, useState, useEffect } from "react";
import Pagination from "../Pagination";
const showResult = "Showing 01 - 10 of 139 Results";
import Data from "/src/productsJSON/InductionCooker.json"
import NavItems from "../../../components/NavItems";
import ProductCardsCustom from "../ProductCardsCustom";
import PageHeaderCustom from "../../../components/PageHeaderCustom";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Link } from "react-router-dom";
import Rating from "../../../components/Sidebar/rating";

const banners = [
  {
    img: '/src/assets/categories/inductioncooker/banner/1.png'
  },
  {
    img: '/src/assets/categories/inductioncooker/banner/2.png'
  },
  {
    img: '/src/assets/categories/inductioncooker/banner/3.png'
  },
  {
    img: '/src/assets/categories/inductioncooker/banner/4.png'
  },
  {
    img: '/src/assets/categories/inductioncooker/banner/5.png'
  },
  {
    img: '/src/assets/categories/inductioncooker/banner/6.png'
  },
]

const InductionCooker = () => {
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
  const [GridList, setGridList] = useState(true);
  const [products, setProducts] = useState(Data);


  //   category active colors
  const [selectedCategory, setSelectedCategory] = useState("All");

  // pagination
  // Get current products to display
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 12; // Number of products per page

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = products.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  // Function to change the current page
  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  // category based filtering

  return (
    <div>
      <NavItems/>
      {/* shop page */}
      <div className="shop-page padding-tb">
        <div className="container">


          <PageHeaderCustom curPage={"Shop / Induction cooker"} />


          <div style={{border:'none',borderRadius:'10px', overflow:'hidden'}}>
            <img width={1296} src="/src/assets/categories/inductioncooker/banner/ban.png" alt="" />
            <Swiper
              slidesPerView={4}
              spaceBetween={30}
           
              modules={[Pagination]}
              className="mySwiper"
              style={{backgroundColor:'#ffbb01', padding:'20px 30px'}}
            >
              {products.map((product,i) => (
                <SwiperSlide key={i} style={{borderRadius:'10px', overflow:'hidden'}}>
                  <div className="product-item" >
                    <div className="product-thumb">
                      <div className="pro-thumb" >
                      <Link to={`/shop/${product.id}`}>
                        <img src={`${product.img}`} alt={`${product.img}`} style={{padding:'20px'}}/>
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
                      <div className="d-flex justify-content-between" style={{width:'220px'}}>
                        <h6 style={{fontSize:'24px', marginTop:'4px'}}>$ {product.price}</h6>
                        <button onClick={() => addToCart(product)} className="lab-btn" style={{padding:'6px'}}>
                          <span>Add To Cart</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
              
            </Swiper>
          </div>

          <div>
            <Swiper
              slidesPerView={2}
              spaceBetween={30}

              modules={[Pagination]}
              className="mySwiper mt-5"
            >
              {banners.map((banner, i) => (
                <SwiperSlide key={i}>
                  <img style={{borderRadius: '10px'}} src={banner.img} alt="" />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>


          <div className="row justify-content-center">
            <div className="col-lg-12 col-12">
              <article>
                <div style={{backgroundColor:'white'}} className="mt-5 shop-title d-flex flex-wrap justify-content-between">
                  <p>{showResult}</p>
                  <div
                    className={`product-view-mode ${
                      GridList ? "gridActive" : "listActive"
                    }`}
                  >
                    <a className="grid" onClick={() => setGridList(!GridList)}>
                      <i className="icofont-ghost"></i>
                    </a>
                    <a className="list" onClick={() => setGridList(!GridList)}>
                      <i className="icofont-listine-dots"></i>
                    </a>
                  </div>
                </div>
                
                <div>
                  <ProductCardsCustom
                    products={currentProducts}
                    GridList={GridList}
                  />
                </div>
                <Pagination
                  productsPerPage={productsPerPage}
                  totalProducts={products.length}
                  paginate={paginate}
                  activePage={currentPage}
                />
              </article>
            </div>
            
          </div>

          <div className="row justify-content-center mt-5 gap-5">
            <p>
              Máy giặt là thiết bị gia dụng tiện lợi của mọi nhà bởi khả năng giúp công việc
              giặt giũ quần áo trở nên nhẹ nhàng và tiết kiệm thời gian.
              Cùng Điện máy XANH tìm hiểu thêm về những đặc điểm và công dụng của máy
              giặt qua đoạn thông tin dưới đây nhé!
            </p>
            <h4>Bảng thông số kỹ thuật máy giặt</h4>

            <table style={{border:'1px solid', fontSize:'20px', width:'1000px'}}>

              <tr style={{border:'1px solid', height:'60px'}}>
                <td style={{border:'1px solid', padding:'10px'}}>Loại máy</td>
                <td style={{border:'1px solid', padding:'10px'}}>
                  Cửa ngang, Cửa trên, Tủ chăm sóc quần áo, Tháp giặt sấy
                </td>
              </tr>

              <tr style={{border:'1px solid', height:'60px'}}>
                <td style={{border:'1px solid', padding:'10px'}}>Kiểu động cơ</td>
                <td style={{border:'1px solid', padding:'10px'}}>
                Truyền động trực tiếp, Truyền động gián tiếp
                </td>
              </tr>

              <tr style={{border:'1px solid', height:'60px'}}>
                <td style={{border:'1px solid', padding:'10px'}}>Chất liệu lồng giặt</td>
                <td style={{border:'1px solid', padding:'10px'}}>
                Thép không rỉ
                </td>
              </tr>

              <tr style={{border:'1px solid', height:'60px'}}>
                <td style={{border:'1px solid', padding:'10px'}}>Khối lượng giặt</td>
                <td style={{border:'1px solid', padding:'10px'}}>
                Dưới 8 kg, 8 - 9 kg, 9.5 - 10 kg, Từ 10.5 - 11 kg, Từ 11.5 - 12.5 kg, Từ 13 kg trở lên
                </td>
              </tr>
            </table>
          </div>


        </div>
      </div>
    </div>
  );
};

export default InductionCooker;
