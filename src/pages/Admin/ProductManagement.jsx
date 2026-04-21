import React, { useState } from "react";
import PageHeader from "../../components/PageHeader";
import NavItems from "../../components/NavItems";
import Data from '../../products.json'
import ShopCategory from "../Shop/ShopCategory";

const ProductManagement = () => {
  const [products, setProducts] = useState(Data);
  const [form, setForm] = useState({ id: null, name: "", price: "", description: "" });
  const [isEditing, setIsEditing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerpage] = useState(12);  // Giới hạn số lượng đơn hàng hiển thị trên mỗi trang

  const indexOfLastUser = currentPage * productsPerpage;
  const indexOfFirstUser = indexOfLastUser - productsPerpage;
  const currentProducts = products.slice(indexOfFirstUser, indexOfLastUser);

  // Chuyển trang
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Tính toán tổng số trang
  const totalPages = Math.ceil(products.length / productsPerpage);


  // Xử lý thêm hoặc cập nhật sản phẩm
  const handleSave = () => {
    if (isEditing) {
      setProducts(products.map((p) => (p.id === form.id ? form : p)));
      setIsEditing(false);
    } else {
      const newProduct = { ...form, id: Date.now() };
      setProducts([...products, newProduct]);
    }
    setForm({ id: null, name: "", price: "", description: "" });
  };

  // Xử lý xóa sản phẩm
  const handleDelete = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  // Xử lý chỉnh sửa sản phẩm
  const handleEdit = (product) => {
    setForm(product);
    setIsEditing(true);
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

  return (
    <div>
        <PageHeader title={"Product Management"} curPage={"Admin / Products"} />
        <div className="container">
            <h2 className="">Quản lý sản phẩm</h2>

            {/* Form thêm/sửa sản phẩm */}
            <div className="d-flex" style={{flexDirection:'column', alignItems:'flex-start'}}>
                <input
                style={{width:'300px',height:'60px', marginBottom:'10px'}}
                type="text"
                placeholder="Tên sản phẩm"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <input
                style={{width:'300px',height:'60px', marginBottom:'10px'}}
                type="number"
                placeholder="Giá sản phẩm"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                />
                <textarea
                style={{width:'300px',height:'60px', marginBottom:'10px'}}
                placeholder="Hình ảnh"
                value={form.img}
                onChange={(e) => setForm({ ...form, img: e.target.value })}
                />
                <button className="lab-btn text-white" onClick={handleSave}>{isEditing ? "Cập nhật" : "Thêm sản phẩm"}</button>
            </div>

            <div style={{marginTop:'20px'}}>
              <ShopCategory
                filterItem={filterItem}
                menuItems={menuItems}
                setProducts={setProducts}
                selectedCategory={selectedCategory }
              />
            </div>

            {/* Danh sách sản phẩm */}
            <h2>Danh sách sản phẩm</h2>
            <div className="d-flex flex-wrap gap-3">
                {currentProducts.map((product, i) => (
                    <div key={product.id}>
                      <div className="card" style={{width: '200px', height:'320px',marginBottom:'2px'}} >
                        <img src={product.img} style={{padding:'24px'}}></img>
                        <div className="card-body">
                          <h5 className="card-title">{product.name}</h5>
                          <p className="fw-bold">Price: {product.price}</p>
                        </div>
                      </div>
                      <div className="d-flex justify-content-evenly" style={{marginBottom:'30px'}}>
                        <button
                          className="lab-btn"
                          onClick={() => handleEdit(product)}
                          style={{height:'40px', width: '60px', padding:'0', background: '#2196f3', color: 'white'}}
                        >
                          Sửa</button>
                        <button
                          className="lab-btn"
                          onClick={() => handleDelete(product.id)}
                          style={{height:'40px', width: '60px', padding:'0', background: '#da1d28', color: 'white'}}
                        >
                          Xóa</button>
                      </div>
                    </div>

                    
                    ))}
            </div>

            <div style={{display:'flex', justifyContent:'center', fontSize:'18'}}>
              Hiển thị {currentProducts.length} sản phẩm trên {products.length} sản phẩm.
            </div>

            <div className="pagination" style={{display:'flex', justifyContent:'center', padding:'20px 0 60px 0'}}>
              <button className=""
                onClick={() => paginate(currentPage - 1)}
                disabled={currentPage === 1}
              >
                Previous
              </button>
              {[...Array(totalPages).keys()].map((number) => (
                <button
                  key={number + 1}
                  onClick={() => paginate(number + 1)}
                  className={currentPage === number + 1 ? "active bg-primary text-white" : ""}
                  style={{padding:'0 20px', margin:'0 5px'}}
                >
                  {number + 1}
                </button>
              ))}
              <button
                onClick={() => paginate(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </div>

        </div>
    </div>
  );
};

export default ProductManagement;
