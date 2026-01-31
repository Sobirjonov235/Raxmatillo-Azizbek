import React from 'react'
import './Footer.css'
import logo from '../assets/logo.png'

function Footer() {
  return (
        <footer className="footer">
  <div className="footer-inner">
    <div className="footer-left">
      <img src={logo} alt="logo" />
      <p>
        Ремонт бытовой техники в Алматы.<br />
        Обслуживание по европейским стандартам качества
      </p>
    </div>

    <div className="footer-right">
      <p>Все права защищены. Алматы 2019</p>
      <button className="footer-btn">↑</button>
    </div>
  </div>
</footer>

  )
}

export default Footer