import React from "react";
import { Link } from "react-router-dom";

function Navbar({ cartCount, openCartModal }) {
  return (
    <header className="navbar">
      <Link to="/equipment" className="logo">
        <img src="https://www.svgrepo.com/show/503173/apple-logo.svg" alt="logo" width="30" height="30" />
        <h1>Apple Store</h1>
      </Link>

      <nav>
        <Link to="/contact">Связаться</Link>
        <Link to="/equipment">Техника</Link>
        <Link to="/news">Новости</Link>
        <Link to="/branches">Главные Филиалы</Link>
        <Link to="/reviews">Отзывы</Link>

        {/* Иконка корзины со счетчиком и обработчиком клика */}
        <div 
          className="cart-icon-container" 
          onClick={openCartModal}
          style={{ position: "relative", display: "inline-block", marginLeft: "15px", cursor: "pointer" }}
        >
          <span style={{ fontSize: "20px" }}>🛒</span>
          {cartCount > 0 && (
            <span className="cart-badge">
              {cartCount}
            </span>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;