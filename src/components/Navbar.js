import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {
    const { totalItems } = useCart();

    return (
        <nav className="navbar">
            <Link to="/" className="nav-brand">
                ShopEase
            </Link>
            <div className="nav-links">
                <Link to="/">Products</Link>
                <Link to="/cart" className="cart-link">
                    Cart <span className="cart-badge">{totalItems}</span>
                </Link>
            </div>
        </nav>
    );
}

export default Navbar;
