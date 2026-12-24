import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
    const { cart, updateQuantity, removeFromCart, grandTotal } = useCart();

    const formatINR = (usdAmount) => {
        return Math.round(usdAmount * 85).toLocaleString("en-IN");
    };

    if (cart.length === 0) {
        return (
            <div className="container empty-cart">
                <h2>Your cart is empty</h2>
                <p>Looks like you haven't added anything yet.</p>
                <Link to="/" className="btn-primary">
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="container">
            <h2>Shopping Cart</h2>
            <div className="cart-list">
                {cart.map((item) => (
                    <div key={item.id} className="cart-item">
                        <img src={item.image} alt={item.title} />
                        <div className="cart-item-info">
                            <h3>{item.title}</h3>
                            <p>₹{formatINR(item.price)} each</p>
                        </div>
                        <div className="quantity-controls">
                            <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                            <span>{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                        </div>
                        <div className="cart-item-total">
                            ₹{formatINR(item.price * item.quantity)}
                        </div>
                        <button
                            className="btn-danger"
                            onClick={() => removeFromCart(item.id)}
                        >
                            Remove
                        </button>
                    </div>
                ))}
            </div>
            <div className="cart-summary">
                <h3>Grand Total: ₹{formatINR(grandTotal)}</h3>
            </div>
        </div>
    );
}

export default Cart;
