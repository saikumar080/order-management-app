import { useEffect, useState } from "react";
import api from "../api";
export default function AdminOrders(){
    const [orders,setOrders]=useState([]);
    useEffect(()=>{
        fetchOrders();
    },[]);

    const fetchOrders=async()=>{
        const res=await api.get("/admin/orders");
        setOrders(res.data);
    };
    
   const markDelivered = async (id) => {
  try {
    console.log("Updating order:", id);

    const res = await api.put(`/admin/order/${id}`);
    console.log("Response:", res.data);

    setOrders(orders.map(o =>
      o.id === id ? { ...o, status: "Delivered" } : o
    ));
  } catch (err) {
    console.error("Update error:", err.response || err.message);
    alert("Failed to update order status");
  }
};


    return(
        <div>
            <h2>Admin Panel -All Orders</h2>
            <table border="1" cellPadding="10" style={{width:"100%"}}>
                 <thead>
          <tr>
            <th>ID</th>
            <th>Buyer</th>
            <th>Product</th>
            <th>Qty</th>
            <th>Address</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
            {orders.map(order => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{order.buyerName}</td>
              <td>{order.productName}</td>
              <td>{order.quantity}</td>
              <td>{order.address}</td>
              <td>
                <b style={{ color: order.status === "Delivered" ? "green" : "orange" }}>
                  {order.status}
                </b>
              </td>
              <td>
                {order.status === "Pending" && (
                  <button onClick={() => markDelivered(order.id)}>
                    Mark Delivered
                  </button>
                )}
              </td>
            </tr>
          ))}
        
        </tbody>
            </table>
        </div>
    )
}