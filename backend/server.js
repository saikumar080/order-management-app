const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/products', (req,res)=>{
  db.all("SELECT * FROM products", (err,rows)=>{
    res.json(rows);
  });
});

app.post('/order', (req,res)=>{
  const {buyerName, productName, quantity, address} = req.body;
  db.run(`INSERT INTO orders (buyerName, productName, quantity, address, status)
          VALUES (?, ?, ?, ?, 'Pending')`,
          [buyerName, productName, quantity, address],
          function(){
            res.json({orderId: this.lastID});
          });
});

app.get('/order/:id', (req,res)=>{
  db.get("SELECT * FROM orders WHERE id = ?", [req.params.id], (err,row)=>{
    res.json(row);
  });
});

app.get('/admin/orders', (req,res)=>{
  db.all("SELECT * FROM orders", (err,rows)=>{
    res.json(rows);
  });
});

app.put('/admin/order/:id', (req,res)=>{
  db.run("UPDATE orders SET status='Delivered' WHERE id=?", [req.params.id], function(err) {
      if (err) {
        console.error(err);
        return res.status(500).json({ success: false, error: "Failed to update order" });
      }
      if (this.changes === 0) {
        return res.status(404).json({ success: false, error: "Order not found" });
      }
      res.json({ success: true });
    })
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=>{
  console.log(`Server running on port ${PORT}`);
});
