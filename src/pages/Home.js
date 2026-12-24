import React, { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";

function Home() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [sortOrder, setSortOrder] = useState("default");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

   // 1. Fetch categories
  useEffect(() => {
      const base = "https://fakestoreapi.com";
      fetch(base + "/products/categories")
          .then((res) => {
              if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
              return res.json();
          })
          .then((data) => setCategories(data))
          .catch((err) => console.error("Failed to load categories:", err));
  }, []);

  // 2. Fetch products (all or by category)
  useEffect(() => {
      setLoading(true);
      setError(null);

      const base = "https://fakestoreapi.com";
      const url =
          selectedCategory === "all"
              ? base + "/products"
              : base + "/products/category/" + selectedCategory;

      fetch(url)
          .then((res) => {
              if (!res.ok) throw new Error("Failed to fetch products");
              return res.json();
          })
          .then((data) => {
              setProducts(data);
              setLoading(false);
          })
          .catch((err) => {
              setError(err.message);
              setLoading(false);
          });
  }, [selectedCategory]);


    const filteredProducts = products
        .filter((product) =>
            product.title.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .sort((a, b) => {
            if (sortOrder === "low-to-high") return a.price - b.price;
            if (sortOrder === "high-to-low") return b.price - a.price;
            return 0;
        });

    return (
        <div className="container">
            <div className="controls-bar">
                <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="search-input"
                />

                <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                >
                    <option value="all">All Categories</option>
                    {categories.map((cat) => (
                        <option key={cat} value={cat}>
                            {cat.charAt(0).toUpperCase() + cat.slice(1)}
                        </option>
                    ))}
                </select>

                <select
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                >
                    <option value="default">Sort by: Default</option>
                    <option value="low-to-high">Price: Low to High</option>
                    <option value="high-to-low">Price: High to Low</option>
                </select>
            </div>

            {loading && <p className="status-msg">Loading products...</p>}
            {error && <p className="status-msg error">Error: {error}</p>}

            {!loading && !error && filteredProducts.length === 0 && (
                <p className="status-msg">No products match your search.</p>
            )}

            {!loading && !error && (
                <div className="product-grid">
                    {filteredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </div>
    );
}

export default Home;
