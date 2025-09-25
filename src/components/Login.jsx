import React from "react";
import up3 from '../assets/up3.png';
const Login = () => {
  return (
    <div className="login-page">
      <div className="login-left">
        <img src={up3} alt="Login Image" />
        <div className="overlay-text">
          <h1>Welcome Back!</h1>
          <p>Login to continue to your account</p>
        </div>
      </div>
      <div className="login-right">
        <div className="login-card">
          <h2>Login</h2>
          <input type="email" placeholder="Email" />
          <input type="password" placeholder="Password" />
          <button className="btn-primary">Login</button>
          <div className="login-footer">
            Don't have an account? <a href="#" className="login-link">Sign Up</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
