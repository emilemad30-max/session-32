import React, { useState } from 'react'
import './Login.css'
import { useNavigate } from 'react-router-dom'

function Login() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    localStorage.setItem("islog", "true")
    localStorage.setItem("User", JSON.stringify({ email, name, password }))
    navigate('/p')
  }

  return (
    <div className="parentt">
      <div className="pro">
        <span className="login-badge">Welcome Back</span>
        <h2 id="h">Login</h2>
        <p className="login-subtitle">Sign in to continue to your account and complete your order.</p>

        <form id="log" onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="submit-wrapper">
            <input id="submit" type="submit" value="Sign In" />
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login