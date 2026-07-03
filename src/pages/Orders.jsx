import { useState, useEffect } from "react";
import API from "../services/api";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    API.get("/orders").then((res) => {
      const data = res.data;
      setOrders(Array.isArray(data) ? data : []);
    }).catch(() => setOrders([]));
  }, []);

  const getStatusClass = (status) => {
    if (status === "CONFIRMED") return "order-status-confirmed";
    if (status === "DELIVERED") return "order-status-delivered";
    return "order-status-pending";
  };

  return (
    <div className="orders-page">
      <div className="orders-container">
        <h2 className="page-title">📦 My Orders</h2>
        {orders.length === 0 ? (
          <div className="empty-state">
            <p style={{ fontSize: "48px" }}>📦</p>
            <p>No orders yet!</p>
          </div>
        ) : (
          orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <span className="order-id">Order #{order.id}</span>
                <span className={getStatusClass(order.status)}>
                  {order.status}
                </span>
              </div>
              {order.items && order.items.map((item) => (
                <p key={item.id} className="order-item">
                  {item.product.name} × {item.quantity}
                </p>
              ))}
              <p className="order-total">Total: ₹{order.totalAmount}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Orders;