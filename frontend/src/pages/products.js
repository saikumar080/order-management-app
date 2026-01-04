import { useEffect, useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

export default function Products() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch products from backend
    api.get("/products")
      .then(res => setProducts(res.data))
      .catch(err => console.error("Error fetching products:", err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Vegetables & Fruits</h2>
      {products.length === 0 && <p>Loading products...</p>}

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        gap: "20px",
        marginTop: "20px"
      }}>
        {products.map(product => (
          <div key={product.id} style={{
            border: "1px solid #ccc",
            borderRadius: "8px",
            padding: "15px",
            textAlign: "center",
            boxShadow: "0px 3px 8px rgba(0,0,0,0.1)",
            transition: "transform 0.2s",
            cursor: "pointer"
          }}
          onClick={() => navigate("/order", { state: { productName: product.name } })} // Navigate to order page and prefill product
          >
            <h3 style={{ marginBottom: "10px" }}>{product.name}</h3>
            <p style={{ fontWeight: "bold" }}>Price: ₹{product.price} / unit</p>
            <button style={{
              marginTop: "10px",
              padding: "8px 12px",
              borderRadius: "5px",
              border: "none",
              backgroundColor: "#4CAF50",
              color: "white",
              cursor: "pointer"
            }}>Order Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}
