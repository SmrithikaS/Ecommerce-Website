import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Cart() {
  const [items, setItems] = useState([]);

  useEffect(() => { setItems(JSON.parse(localStorage.getItem("cart") || "[]")); }, []);
  function clear() { localStorage.removeItem("cart"); setItems([]); }

  return (
    <div>
      <h1>Cart</h1>
      {items.length === 0 ? <p>No items</p> : (
        <>
          <pre style={{background:"#f7f7f7", padding:8, overflow:"auto"}}>{JSON.stringify(items, null, 2)}</pre>
          <div style={{display:"flex", gap:8}}>
            <Link to="/checkout">Checkout</Link>
          </div>
        </>
      )}
    </div>
  );
}
