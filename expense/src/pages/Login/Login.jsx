import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import "./Login.css"

const Login = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const response = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ username, password })
    });

    const data = await response.json();

    if (data.message === "Login successful") {
      alert("Login Successful");
      navigate("/welcome");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className='login'>
      <h1>Login Page</h1>

      <p>Username:</p>
      <input 
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <p>Password:</p>
      <input 
        type='password'
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      /> 

      <button className='loginbutton' onClick={handleLogin}>
        Login
      </button>

      <a href="/register">New User? Register here</a>
    </div>
  )
}

export default Login
