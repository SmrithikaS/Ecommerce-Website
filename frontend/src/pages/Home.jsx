import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);


  function load() {
    setLoading(true);
    api
      .get("/products/")
      .then((response) => {
        const data = response.data;
        setProducts(data.results ?? data);
      })
      .catch((error) => {
        console.error("Error loading products:", error);
        setProducts([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }
  useEffect(() => { load(); }, []);


  return (
    <div>
      <h1>Products</h1>
      {(
        <div style={{marginTop:16, display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(200px,1fr))", gap:16 }}>
          {products.filter(p => p.name.toLowerCase().includes(q.toLowerCase()))
            .map(p => (
              <Link key={p.id} to={`/product/${p.id}`} style={{border:"1px solid #eee", padding:12, textDecoration:"none", color:"inherit"}}>
                <img src={p.image || "img.avif"} alt={p.name} style={{width:"100%", height:160, objectFit:"cover"}} />
                <h3 style={{margin:"8px 0"}}>{p.name}</h3>
                <div>₹ {p.price}</div>
              </Link>
            ))}
        </div>
      )}
    </div>
  );
}
