import React from 'react'
import { Link } from 'react-router-dom'

const Admin = () => {
  return (
    <div className="container mt-5" style={{display:'flex', flexDirection:'column', gap:'20px'}}>
      <div className="product-details">
        <div className="row align-items-center">

          <div className="col-md-6 col-12">
            <div className="product-thumb">
              <div className="swiper-container pro-single-top">
                  <div className="single-thumb">
                    <img src='https://cdn-icons-png.flaticon.com/512/9703/9703596.png' alt="" />
                  </div>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-12">
            <div className="post-content"
              style={{gap:'20px', display:'flex', flexDirection:'column', justifyContent:'start', height:'500px'}}
            >
              <div>
                <Link to='products' className='lab-btn' style={{color:'white', width:'200px'}}>Quản lý sản phẩm</Link>
              </div>
              
              <div>
                <Link to='users' className='lab-btn' style={{color:'white', width:'200px'}}>Quản lý người dùng</Link>
              </div>

              <div>
                <Link to='orders' className='lab-btn' style={{color:'white', width:'200px'}}>Quản lý đơn hàng</Link>
              </div>
          
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Admin