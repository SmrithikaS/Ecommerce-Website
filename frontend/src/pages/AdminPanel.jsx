import { Link } from "react-router-dom";

export default function AdminPanel(){

  return (
    <div style={{ maxWidth:960, margin:"0 auto", padding:"16px" }}>
      <h1>Admin Panel</h1>
      <div style={{ border:"1px solid #ddd", borderRadius:8, padding:16, marginTop:16 }}>
        <h3>Quick links</h3>
        <ul>
          <li><a href="http://127.0.0.1:8000/admin/" target="_blank" rel="noreferrer">Admin</a></li>
          <li><Link to="/admin/products">Manage Products</Link></li>
          <li><Link to="/admin/orders">Manage Orders</Link></li>
        </ul>
      </div>
    </div>
  );
}
