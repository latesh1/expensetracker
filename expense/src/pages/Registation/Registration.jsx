import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Registration = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
    email: "",
    fullName: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = async () => {
    const response = await fetch("http://localhost:5000/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    });

    const data = await response.json();
    alert(data.message);
    navigate("/login");
  };

  return (
    <div className='register'>
      <h1>Registration</h1>

      <p>Username:</p>
      <input name="username" onChange={handleChange} />

      <p>Password:</p>
      <input name="password" type="password" onChange={handleChange} />

      <p>Email:</p>
      <input name="email" onChange={handleChange} />

      <p>Full Name:</p>
      <input name="fullName" onChange={handleChange} />

      <button className='registerbutton' onClick={handleRegister}>
        Register
      </button>

      <a href="/login">Already have an account? Login here</a>
    </div>
  )
}

export default Registration
