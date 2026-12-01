import React from 'react'
import'./Heeader.css'
import { useNavigate } from 'react-router-dom'

function Header() {
  const navigate = useNavigate()
  return (
    <div className='bod'>
      <div className="par">
          <div className='parent'>
              <h2 className='h'>Welcome to Our Store</h2>
              <button className='but' onClick={() => {
                  navigate('/p')
                }}>All Products</button>
          </div>
      </div>
    </div>
  )
}

export default Header