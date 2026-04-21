// src/pages/admin/OrderManagement.jsx
import React, { useEffect, useState } from "react";
import PageHeader from "../../components/PageHeader";

const OrderManagement = () => {
  const [orders, setOrders] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [ordersPerPage] = useState(5);  // Giới hạn số lượng đơn hàng hiển thị trên mỗi trang

  useEffect(() => {
    const storedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(storedOrders);
  }, []);

  const indexOfLastOrder = currentPage * ordersPerPage;
  const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
  const currentOrders = orders.slice(indexOfFirstOrder, indexOfLastOrder);

  // Chuyển trang
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Tính toán tổng số trang
  const totalPages = Math.ceil(orders.length / ordersPerPage);

  return (
    <div>
        <PageHeader title={"Admin"} curPage={"Admin / Orders"}/>
        <div className="container mt-5" >
            <h2 style={{marginBottom:'50px'}}>Quản lý đơn hàng</h2>
            <table className="table" style={{marginBottom:'50px'}}>
                <thead>
                <tr>
                    <th style={{padding:'20px', borderRadius:'10px 0 0 0', backgroundColor:'#2a83e9', color:'white', fontSize:'20px'}}>
                      Order ID
                    </th>
                    <th style={{padding:'20px', backgroundColor:'#2a83e9', color:'white', fontSize:'20px'}}>
                      Date
                    </th>
                    <th style={{padding:'20px', backgroundColor:'#2a83e9', color:'white', fontSize:'20px'}}>
                      Payment method
                    </th>
                    <th style={{padding:'20px', borderRadius:'0 10px 0 0', backgroundColor:'#2a83e9', color:'white', fontSize:'20px'}}>
                      Items
                    </th>
                </tr>
                </thead>
                <tbody style={{marginBottom:'50px'}}>
                {currentOrders.map((order) => (
                    <tr key={order.orderId} className="mt-5" style={{padding:'20px'}}>
                    <td style={{padding:'20px', fontSize:'18px'}}>{order.orderId}</td>
                      <td style={{padding:'20px', fontSize:'18px'}}>{order.date}</td>
                      <td style={{padding:'20px', fontSize:'18px'}}>{order.paymentMethod}</td>
                      <td style={{padding:'20px', fontSize:'18px'}}>
                          {order.items.map((item, index) => (
                          <div key={index}>{item.name}</div>
                          ))}
                      </td>
                    </tr>
                ))}
                </tbody>
            </table>

            {/* Phân trang */}
            <div className="pagination">
              <button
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

export default OrderManagement;
