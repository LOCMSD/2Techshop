import React, { useEffect } from "react";
import PageHeader from "../../components/PageHeader";
import { Component, Fragment, useState } from "react";
import Search from "./Search";
import Paginationn from "./Pagination";
import ShopCategory from "./ShopCategory";
import PopularPost from "./PopularPost";
import Tags from "./Tags";
import Data from "/src/products.json"
import PageHeaderHome from "../../components/PageHeaderCustom";
import { useParams } from "react-router-dom";
// import required modules
import CategoryLink from "./CategoryLink";
import CategoryLink2 from "./CategoryLink2";

import ProductCards from "./ProductCards";
import { Link } from "react-router-dom";
import Sales from "./Sales";
import Slides from "./Slides";

const showResult = "Showing 01 - 12 of 139 Results";


const Shop = () => {
  const [GridList, setGridList] = useState(true);
  const [products, setProducts] = useState(Data);
  const [cart, setCart] = useState([]); // State để lưu giỏ hàng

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
  const menuItems = [...new Set(Data.map((Val) => Val.category))];

  const filterItem = (curcat) => {
    const newItem = Data.filter((newVal) => {
      return newVal.category === curcat;
    });
    setSelectedCategory(curcat); 
    setProducts(newItem);
    // console.log(selectedCategory)
  };

  const addToCartt = (product) => {
    setCart((prevCart) => [...prevCart, product]); // Thêm sản phẩm vào giỏ hàng
  };

  return (
    <div>

      {/* shop page */}
      <div className="shop-page padding-tb">
        <div className="container">
          <Link className="p-1" to='/'>
            <img style={{borderRadius:'10px'}} src='https://cdnv2.tgdd.vn/mwg-static/dmx/Banner/6e/08/6e0859d1ba47bda8e6c3d68cb83896c9.png' alt="" />
          </Link>

          <div className="mt-5">
            <CategoryLink/>
          </div>


          <div className="row justify-content-center mt-5">
            <div className="col-lg-8 col-12">
              <article>
                <div className="shop-title d-flex flex-wrap justify-content-between" style={{backgroundColor: 'white'}}>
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
                  <ProductCards
                    products={currentProducts}
                    GridList={GridList}
                    addToCartt={addToCartt}
                  />
                </div>
                <Paginationn
                  productsPerPage={productsPerPage}
                  totalProducts={products.length}
                  paginate={paginate}
                  activePage={currentPage}
                />
              </article>
            </div>
            <div className="col-lg-4 col-12">
              <aside>
                <Search products={products} GridList={GridList} />
                {/* <ShopCategory /> */}
                <ShopCategory
                  filterItem={filterItem}
                  menuItems={menuItems}
                  setProducts={setProducts}
                  selectedCategory={selectedCategory }
                />
              </aside>

              <aside className="mt-5">
                <h3>Your cart</h3>
                <ul>
                  {cart.length > 0 ? (
                    cart.map((item, index) => (
                      <li key={index}>
                        {item.name} - ${item.price}
                      </li>
                    ))
                  ) : (
                    <p>Giỏ hàng trống</p>
                  )}
                </ul>
              </aside>
            </div>
          </div>

          <div className="p-3 mt-5">
              <Slides/>
          </div>

          <div className="p-1">
            <CategoryLink2/>
          </div>

          <Sales/>

          <div style={{marginTop: '100px'}}>
            <PopularPost/>
            <Tags />
          </div>


        </div>
      </div>
    </div>
  );
};

export default Shop;
