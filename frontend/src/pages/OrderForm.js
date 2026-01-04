import { useState } from "react";
import api from "../api";
export default function OrderForm() {
  const [form, setForm] = useState({
    buyerName: "",
    productName: "",
    quantity: "",
    address: ""
  });
  const [orderId, setOrderId] = useState(null);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();  

    if (!form.buyerName || !form.productName || !form.quantity || !form.address) {
      alert("Please fill all fields");
      return;
    }

    try {
      const res = await api.post("/order", form);
      setOrderId(res.data.orderId);
      setForm({ buyerName: "", productName: "", quantity: "", address: "" });
    } catch (err) {
      console.error("Error placing order:", err);
      alert("Failed to place order");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Place Your Order</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="buyerName"
          placeholder="Your Name"
          value={form.buyerName}
          onChange={handleChange}
        /><br /><br />
        <input
          name="productName"
          placeholder="Vegetable/Fruit Name"
          value={form.productName}
          onChange={handleChange}
        /><br /><br />
        <input
          name="quantity"
          type="number"
          placeholder="Quantity"
          value={form.quantity}
          onChange={handleChange}
        /><br /><br />
        <input
          name="address"
          placeholder="Delivery Address"
          value={form.address}
          onChange={handleChange}
        /><br /><br />
        <button type="submit">Place Order</button>
      </form>

      {orderId && (
        <div style={{ marginTop: "20px", color: "green" }}>
          ✅ Your order is placed! Order ID: <strong>{orderId}</strong>
        </div>
      )}
    </div>
  );
}
