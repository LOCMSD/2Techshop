/* eslint-disable react/prop-types */
import React, { useState } from "react";
import { Link } from "react-router-dom";

const Search = ({ products, GridList }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  return (
    <div className="widget widget-search" style={{padding:'15px'}}>
      <form className="search-wrapper" >
        <input
          type="text"
          name="s"
          placeholder="Search..."
          defaultValue={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type="submit">
          <i className="icofont-search-2"></i>
        </button>
      </form>

      <div>
        {searchTerm && filteredProducts.map((product) => (
          <Link key={product.id} to={`/shop/${product.id}`} style={{borderBottom:'1px solid #e7e7e7', width:'300px'}}>
            <div className="d-flex gap-2 p-2" >
            <div>
              <div className="pro-thumb h-25" style={{width:'70px'}}>
                <img src={`${product.img}`} alt={`${product.imgAlt}`} width={70} className="flex-{grow|shrink}-0"/>
              </div>
            </div>
            <div className="product-content">
              <p>
                {product.name}
              </p>
              <h6>${product.price}</h6>
            </div>
          </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Search;
