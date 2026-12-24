import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

function ProductDetail({ addToCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const formatINR = (usdPrice) => {
    const inr = Math.round(Number(usdPrice) * 85);
    return "₹" + inr.toLocaleString("en-IN");
  };

  useEffect(() => {
    setLoading(true);
    setError(null);

    const base = "https://fakestoreapi.com";
    fetch(base + "/products/" + id)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch product");
        return res.json();
      })
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p className="status-msg">Loading product details...</p>;
  if (error) return <p className="status-msg error">Error: {error}</p>;
  if (!product) return null;

  return (
    <div className="container">
      <Link to="/" className="back-link">
        ← Back to Products
      </Link>

      <div className="product-detail">
        <img
          src={product.image}
          alt={product.title}
          className="detail-image"
        />

        <div className="detail-info">
          <span className="detail-category">{product.category}</span>
          <h2>{product.title}</h2>
          <p className="detail-price">{formatINR(product.price)}</p>
          <p className="detail-description">{product.description}</p>

          {addToCart && (
            <button
              className="add-btn"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
