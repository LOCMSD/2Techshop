// src/pages/admin/UserManagement.jsx
import React, { useState, useEffect } from 'react';
import PageHeader from '../../components/PageHeader';

const UserManagement = () => {
  // Giả sử chúng ta lưu danh sách người dùng trong localStorage hoặc một file JSON
  const [users, setUsers] = useState(
    JSON.parse(localStorage.getItem('users')) || []
  );

  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerpage] = useState(5);  // Giới hạn số lượng đơn hàng hiển thị trên mỗi trang

  const deleteUser = (id) => {
    const updatedUsers = users.filter(user => user.id !== id);
    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
  };

  const addUser = (newUser) => {
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
  };

  const indexOfLastUser = currentPage * usersPerpage;
  const indexOfFirstUser = indexOfLastUser - usersPerpage;
  const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);

  // Chuyển trang
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Tính toán tổng số trang
  const totalPages = Math.ceil(users.length / usersPerpage);

  return (
    <div>
        <PageHeader title={"Admin"} curPage={"Admin / Users"} />

        <div className="container padding-tb">
            <h2 style={{margin:'20px 0'}}>Quản lý người dùng</h2>
            <button className='lab-btn text-white' style={{margin:'10px 0'}} onClick={() => addUser({ id: Date.now(), name: 'User ' + Date.now(), phone: '0123456789' })}>
                Thêm người dùng
            </button>
            <table>
                <thead>
                <tr style={{backgroundColor:'red', borderRadius:'10px'}}>
                    <th style={{padding:'20px 100px 20px 20px', borderRadius:'10px 0 0 0', backgroundColor:'#2a83e9', color:'white', fontSize:'20px'}}>
                      Order ID
                    </th>
                    <th style={{padding:'20px 100px 20px 20px', backgroundColor:'#2a83e9', color:'white', fontSize:'20px'}}>
                      Tên người dùng
                    </th>
                    <th style={{padding:'20px 100px 20px 20px', backgroundColor:'#2a83e9', color:'white', fontSize:'20px'}}>
                      Số điện thoại
                    </th>
                    <th style={{padding:'20px 100px 20px 20px', borderRadius:'0 10px 0 0', backgroundColor:'#2a83e9', color:'white', fontSize:'20px'}}>
                      Hành động
                    </th>
                </tr>
                </thead>
                <tbody>
                {currentUsers.map(user => (
                    <tr key={user.id} style={{padding:'60px'}}>
                        <td style={{padding:'10px', fontSize:'18px'}}>{user.id}</td>
                        <td style={{padding:'10px', fontSize:'18px'}}>{user.name}</td>
                        <td style={{padding:'10px 30px', fontSize:'18px'}}>{user.phone}</td>
                        <td style={{padding:'10px', fontSize:'18px'}}>
                            <button onClick={() => deleteUser(user.id)}>Xóa</button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

            <div className="pagination" >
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

export default UserManagement;
