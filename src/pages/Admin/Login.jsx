// src/pages/admin/Login.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeaderCustom from '../../components/PageHeaderCustom';
import PageHeader from '../../components/PageHeader';
import { Link } from 'react-router-dom';
const LoginAdmin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const [errorMessage, setErrorMessage] = useState("");
  const handleLogin = (e) => {
    e.preventDefault();
    // Thực hiện logic đăng nhập (kiểm tra username và password)
    if (username === 'admin' && password === 'admin123') {
      // Lưu thông tin vào localStorage hoặc context
      localStorage.setItem('admin', JSON.stringify({ username }));
      navigate('/admin');
    } else {
      alert('Sai thông tin đăng nhập!');
    }
  };

  return (
  <div>
    <PageHeader/>
    <div className="login-section padding-tb section-bg">
        <div className="container">
          <div className="account-wrapper">
            <h3 className="title">Login Admin</h3>

            <form className="account-form" onSubmit={handleLogin}>
              <div className="form-group">
              <input placeholder='Admin' type="text" value={username} onChange={(e) => setUsername(e.target.value)} required />
              </div>
              <div className="form-group">
              <input placeholder='Password' type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              {/* showing error message */}
              <div>
                {errorMessage && (
                  <div className="error-message text-danger">
                    {errorMessage}
                  </div>
                )}
              </div>
              <div className="form-group">
                <div className="d-flex justify-content-between flex-wrap pt-sm-2">
                  <div className="checkgroup">
                    <input type="checkbox" name="remember" id="remember" />
                    <label htmlFor="remember">Remember Me</label>
                  </div>
                  <Link to="/forgetpass">Forget Password?</Link>
                </div>
              </div>
              <div className="form-group text-center">
                <button className="d-block lab-btn">
                  <span>Login</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
  </div>
  );
};

export default LoginAdmin;

      // <div className="container">
      //   <h2>Đăng nhập Admin</h2>
      //   <form onSubmit={handleLogin}>
      //     <div>
      //       <label>Tên đăng nhập</label>
      //       <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required />
      //     </div>
      //     <div>
      //       <label>Mật khẩu</label>
      //       <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      //     </div>
      //     <button type="submit">Đăng nhập</button>
      //   </form>
      // </div>