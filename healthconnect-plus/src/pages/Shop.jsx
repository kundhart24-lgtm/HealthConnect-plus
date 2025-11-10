import React, { useState } from "react";

const products = [
  { name: "Paracetamol", price: 50, expiry: "2026-01-01", img: "https://via.placeholder.com/150" },
  { name: "Amoxicillin", price: 100, expiry: "2025-12-01", img: "https://via.placeholder.com/150" },
  { name: "Vitamin C", price: 80, expiry: "2026-03-15", img: "https://via.placeholder.com/150" },
  { name: "Ibuprofen", price: 60, expiry: "2025-11-20", img: "https://via.placeholder.com/150" },
  { name: "Insulin", price: 500, expiry: "2026-05-10", img: "https://via.placeholder.com/150" },
  // Add 50+ more as needed
];

export default function Shop() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");

  const addToCart = (product) => setCart([...cart, product]);

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Shop</h1>
      <input 
        type="text" 
        placeholder="Search products..." 
        value={search} 
        onChange={e => setSearch(e.target.value)}
      />
      <div style={{ float: "right" }}>
        <button>Cart ({cart.length})</button>
      </div>

      <div className="grid" style={{ marginTop: "2rem" }}>
        {filtered.map((p, i) => (
          <div key={i} className="card">
            <img src={p.img} alt={p.name} width="100%" />
            <h3>{p.name}</h3>
            <p>Price: ₹{p.price}</p>
            <p>Expiry: {p.expiry}</p>
            <button onClick={() => addToCart(p)}>Buy</button>
          </div>
        ))}
      </div>
    </div>
  );
}
