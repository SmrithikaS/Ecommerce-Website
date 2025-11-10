import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const bar = { background: "black", display:"flex", gap:12, padding:"12px 16px"};

  const isAdmin = !!(user?.is_staff || user?.role === "admin");

  return (
    <nav style={bar}>
      <Link to="/" style={{textDecoration: "none", color: "#e4eaecff"}}>Home</Link>
      <Link to="/cart" style={{textDecoration: "none", color: "#e4eaecff"}}>Cart</Link>
      <div style={{ marginLeft: "auto" }} />
      {isAdmin && <Link to="/admin">Admin</Link>}   
      {user ? (
          <button onClick={logout}>Logout</button>
      ) : (
        <>
          <Link to="/login" style={{textDecoration: "none", color: "#e4eaecff"}}>Login</Link>
          <Link to="/register" style={{textDecoration: "none", color: "#e4eaecff"}}>Register</Link>
        </>
      )}
    </nav>
  );
}
