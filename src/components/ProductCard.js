import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
    const { addToCart } = useCart();

    const priceInINR = Math.round(product.price * 85).toLocaleString("en-IN");

    return (
        <div className="product-card">
            <Link to={`/product/${product.id}`} className="product-image-link">
                <img src={product.image} alt={product.title} />
            </Link>
            <div className="product-info">
                <span className="product-category">{product.category}</span>
                <Link to={`/product/${product.id}`} className="product-title">
                    {product.title}
                </Link>
                <div className="product-meta">
                    <span className="product-price">₹{priceInINR}</span>
                    <span className="product-rating">
                        ⭐ {product.rating?.rate} ({product.rating?.count})
                    </span>
                </div>
                <button
                    className="btn-primary"
                    onClick={() => addToCart(product)}
                >
                    Add to Cart
                </button>
            </div>
        </div>
    );
}

export default ProductCard;
