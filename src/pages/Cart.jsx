import { useState, useEffect } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/cart").then((res) => setCartItems(res.data));
  }, []);

  const toggleSelect = (id) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const removeFromCart = async (id) => {
    await API.delete(`/cart/${id}`);
    setCartItems(cartItems.filter((item) => item.id !== id));
    setSelectedItems(selectedItems.filter((i) => i !== id));
  };

  const placeOrder = async () => {
    if (selectedItems.length === 0) {
      alert("Please select items to order!");
      return;
    }
    try {
      await API.post("/orders/place");
      alert("Order placed successfully! 🎉");
      navigate("/orders");
    } catch (err) {
      alert("Failed to place order!");
    }
  };

  const selectedCartItems = cartItems.filter((item) =>
    selectedItems.includes(item.id)
  );

  const total = selectedCartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity, 0
  );

  return (
    <div className="cart-page">
      <div className="cart-container">
        <h2 className="page-title">🛒 My Cart</h2>
        {cartItems.length === 0 ? (
          <div className="empty-state">
            <p style={{ fontSize: "48px" }}>🛒</p>
            <p>Your cart is empty!</p>
          </div>
        ) : (
          <>
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <input
                    type="checkbox"
                    checked={selectedItems.includes(item.id)}
                    onChange={() => toggleSelect(item.id)}
                    style={{ width: "18px", height: "18px", cursor: "pointer" }}
                  />
                  <div>
                    <p className="cart-item-name">{item.product.name}</p>
                    <p className="cart-item-price">₹{item.product.price} × {item.quantity}</p>
                  </div>
                </div>
                <button className="btn-remove" onClick={() => removeFromCart(item.id)}>
                  Remove
                </button>
              </div>
            ))}

            {selectedItems.length > 0 && (
              <>
                <div className="cart-total-box">
                  <span className="cart-total-label">Selected Total</span>
                  <span className="cart-total-amount">₹{total}</span>
                </div>
                <button className="btn-primary"
                  style={{ width: "100%", padding: "14px", marginTop: "16px", fontSize: "16px" }}
                  onClick={placeOrder}>
                  Place Order ({selectedItems.length} items) 🎉
                </button>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;