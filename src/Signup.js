import React, { useState } from "react";
import './styles.css';
import axios from 'axios';

const Signup = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await axios.post('http://localhost:5000/api/users/signup', formData);
    console.log('Success:', res.data);
    alert(res.data.message);
  } catch (err) {
  console.error('Signup failed:', err.response?.data || err.message);
  alert('Error: ' + (err.response?.data?.details || 'Signup failed'));

}
};


  return (
    <div className="container my-5">
      <h2>Signup</h2>
      <form className="form-box" onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="fullName" className="form-label">Full Name</label>
          <input type="text" className="form-control" id="fullName" onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email address</label>
          <input type="email" className="form-control" id="email" onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label">Password</label>
          <input type="password" className="form-control" id="password" onChange={handleChange} />
        </div>
        <button type="submit" className="btn btn-success">Signup</button>
      </form>
      <p className="mt-3 text-center">Already have an account? <a href="/Login">Loginhere</a></p>
    </div>
  );
};

export default Signup;
