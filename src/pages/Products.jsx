import { useState, useEffect } from "react";
import API from "../services/api";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/products").then((res) => {
      setProducts(res.data);
      setLoading(false);
    });
  }, []);

  const addToCart = async (productId) => {
    try {
      await API.post(`/cart/add?productId=${productId}&quantity=1`);
      alert("Added to cart! 🛒");
    } catch (err) {
      alert("Please login first!");
    }
  };

  if (loading) return (
    <div className="loading">Loading products...</div>
  );

  return (
    <div className="products-page">
      <div className="hero-section">
        <h1 className="hero-title">Welcome to ShopEase 🛍️</h1>
        <p className="hero-subtitle">Find the best products at the best prices</p>
      </div>
      <div className="products-container">

        <h2 className="products-title">All Products</h2>
        <div className="products-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                 
                />
              </div>
              <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-footer">
                  <span className="product-price">₹{product.price}</span>
                  <button className="btn-primary" onClick={() => addToCart(product.id)}>
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Products;