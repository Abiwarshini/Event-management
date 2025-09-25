import React, { useState } from 'react';
import SignupImage from '../assets/Login.gif'; // your left side image

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData); // replace with your API call
  };

  return (
    <div className="login-page">
      {/* Left side */}
      <div className="login-left">
        <img src={SignupImage} alt="Signup" />
        <div className="overlay-text">
          <h1>Join Us!</h1>
          <p>Create your account to stay updated with events</p>
        </div>
      </div>

      {/* Right side card */}
      <div className="login-right">
        <div className="login-card">
          <h2>Sign Up</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
            <button type="submit" className="btn-primary">Sign Up</button>
          </form>
          <p className="login-footer">
            Already have an account? <a href="/login" className="login-link">Login</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
