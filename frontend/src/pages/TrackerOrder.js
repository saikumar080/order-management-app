import { useState } from "react";
import api from "../api";

export default function TrackerOrder() {
  const [id, setId] = useState("");           // Order ID input
  const [order, setOrder] = useState(null);   // Order details
  const [error, setError] = useState("");     // Error message

  const track = async () => {
    if (!id) {
      alert("Please enter Order ID");
      return;
    }

    try {
      const res = await api.get(`/order/${id}`);
      
      if (res.data) {
        setOrder(res.data);
        setError("");
      } else {
        setOrder(null);
        setError("Order not found");
      }
    } catch (err) {
      console.error("Error fetching order:", err);
      setError("Failed to fetch order. Please try again.");
      setOrder(null);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Track Your Order</h2>

      <input
        placeholder="Enter Order ID"
        value={id}
        onChange={e => setId(e.target.value)}
      />
      <button onClick={track} style={{ marginLeft: "10px" }}>Check</button>

      {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}

      {order && (
        <div style={{ marginTop: "20px", border: "1px solid #ccc", padding: "10px", borderRadius: "5px" }}>
          <p><strong>Order ID:</strong> {order.id}</p>
          <p><strong>Buyer:</strong> {order.buyerName}</p>
          <p><strong>Product:</strong> {order.productName}</p>
          <p><strong>Quantity:</strong> {order.quantity}</p>
          <p><strong>Delivery Address:</strong> {order.address}</p>
          <p><strong>Status:</strong> {order.status}</p>
        </div>
      )}
    </div>
  );
}
