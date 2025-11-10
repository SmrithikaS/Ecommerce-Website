import { useState } from "react";
import api from "../api/axios";

export default function Register() {
  const [username, setU] = useState("");
  const [email, setE] = useState("");
  const [password, setP] = useState("");


  function submit(e) {
    e.preventDefault();
    api
      .post("/auth/register/", { username, email, password })
      .then(() => {
        alert("Registered. Now login.");
        setU("");
        setE("");
        setP("");
      })
      .catch((err) => {
        console.error("Registration failed:", err);
        alert("Error registering user. Please try again.");
      });
  }
  return (
    <form onSubmit={submit}>
      <h1>Register</h1>
      <input style={{display:"block", margin:"8px 0"}} placeholder="username" value={username} onChange={e=>setU(e.target.value)} />
      <input style={{display:"block", margin:"8px 0"}} placeholder="email" value={email} onChange={e=>setE(e.target.value)} />
      <input style={{display:"block", margin:"8px 0"}} type="password" placeholder="password" value={password} onChange={e=>setP(e.target.value)} />
      <button>Create account</button>
    </form>
  );
}
