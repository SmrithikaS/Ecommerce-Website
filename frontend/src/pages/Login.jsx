import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Login() {
  const [username, setU] = useState("");
  const [password, setP] = useState("");
  const { login } = useAuth();
  const nav = useNavigate();

 function submit(e) {
    e.preventDefault();
    login(username, password)
      .then(() => {
        nav("/");
      })
      .catch((err) => {
        console.error("Login failed:", err);
        alert("Invalid username or password");
      });
  }
  return (
    <form onSubmit={submit}>
      <h1>Login</h1>
      <input style={{ display:"block", margin:"8px 0" }} placeholder="username" value={username} onChange={e=>setU(e.target.value)} />
      <input style={{ display:"block", margin:"8px 0" }} type="password" placeholder="password" value={password} onChange={e=>setP(e.target.value)} />
      <button>Sign in</button>
    </form>
  );
}
