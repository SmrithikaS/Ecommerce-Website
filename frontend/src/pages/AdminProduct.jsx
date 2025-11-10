import { useEffect, useState } from "react";
import api from "../api/axios";

export default function AdminProducts(){
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);

  function add() {
    api
      .post("/products/admin/products/", {
        name,
        price,
        slug: name.toLowerCase().replace(/\s+/g, "-"),
      })
      .then(() => {
        setName("");
        setPrice(0);
        load();
      })
      .catch((error) => {
        console.error("Error adding product:", error);
      });
  }

  function remove(id) {
    if (!confirm("Delete product?")) return;
    api
      .delete(`/products/admin/products/${id}/`)
      .then(() => {
        load();
      })
      .catch((error) => {
        console.error("Error deleting product:", error);
      });
  }

  useEffect(()=>{ load(); },[]);

  return (
    <div>
      <h1>Admin: Products</h1>

      <div style={{display:"flex", gap:8, margin:"12px 0"}}>
        <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
        <input type="number" placeholder="Price" value={price} onChange={e=>setPrice(+e.target.value||0)} />
        <button onClick={add}>Add</button>
      </div>

      <table style={{ width:"100%", borderCollapse:"collapse" }}>
        <thead><tr><th style={{border:"1px solid #ddd", padding:8 }}>ID</th><th style={{ border:"1px solid #ddd", padding:8 }}>Name</th><th style={{ border:"1px solid #ddd", padding:8 }}>Price</th><th style={{ border:"1px solid #ddd", padding:8 }}>Actions</th></tr></thead>
        <tbody>
          {items.map(p=>(
            <tr key={p.id}>
              <td style={{ border:"1px solid #ddd", padding:8 }}>{p.id}</td>
              <td style={{ border:"1px solid #ddd", padding:8 }}>{p.name}</td>
              <td style={{ border:"1px solid #ddd", padding:8 }}>₹ {p.price}</td>
              <td style={{ border:"1px solid #ddd", padding:8 }}><button onClick={()=>remove(p.id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
