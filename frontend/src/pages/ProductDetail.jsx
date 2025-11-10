import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";

export default function ProductDetail() {
  const { id } = useParams();
  const [p, setP] = useState(null);
  const [qty, setQty] = useState(1);

useEffect(() => {
    api
      .get(`/products/${id}/`)
      .then((response) => {
        setP(response.data);
      })
      .catch((error) => {
        console.error("Failed to load product:", error);
        setP(null);
      });
  }, [id]);

  function addToCart() {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.push({ product_id: p.id, qty });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart");
  }
  if (!p) return <p>Loading…</p>;
  return (
    <div>
      <img src={p.image || "img.avif"} alt={p.name} style={{width:320, maxWidth:"100%", border:"1px solid #eee"}} />
      <h2>{p.name}</h2>
      <div>₹ {p.price}</div>
      <p style={{whiteSpace:"pre-wrap"}}>{p.description}</p>
      <label>Qty <input type="number" min={1} value={qty} onChange={e=>setQty(+e.target.value || 1)} /></label>
      <button style={{marginLeft:8}} onClick={addToCart}>Add to cart</button>
    </div>
  );
}
