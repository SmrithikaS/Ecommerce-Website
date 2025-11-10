import { useState } from "react";
import api from "../api/axios";

export default function Checkout() {
  const [name, setName] = useState("");
  const [addr, setAddr] = useState("");

function placeOrder() {
    const items = JSON.parse(localStorage.getItem("cart") || "[]");
    api
      .post("/orders/", {
        shipping_name: name,
        shipping_address: addr,
        items,
      })
      .then((response) => {
        const data = response.data;
        localStorage.removeItem("cart");
        alert(`Order placed #${data.id}`);
      })
      .catch((error) => {
        console.error("Error placing order:", error);
        alert("Failed to place order. Please try again.");
      });
  }

  return (
    <div>
      <h1>Checkout</h1>
      <input style={{ display:"block", margin:"8px 0", width:"100%", maxWidth:420 }} placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} />
      <textarea style={{ display:"block", margin:"8px 0", width:"100%", maxWidth:420 }} rows={4} placeholder="Address" value={addr} onChange={e=>setAddr(e.target.value)} />
      <button onClick={placeOrder}>Place Order</button>
    </div>
  );
}
