import { createContext, useContext, useState, useEffect } from "react";
import api from "../api/axios";

const Ctx = createContext({ user: null, login: async()=>{}, logout: ()=>{} });

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);


  function login(username, password) {
    return api
      .post("/auth/login/", { username, password })
      .then((res) => {
        const data = res.data;
        localStorage.setItem("access", data.access);
        localStorage.setItem("refresh", data.refresh);
        return api.get("/auth/me/");
      })
      .then((res) => {
        setUser(res.data);
      })
      .catch((err) => {
        console.error("Login failed:", err);
        throw err; 
      });
  }

  function logout() {
    localStorage.clear();
    setUser(null);
  }


  useEffect(() => {
    const token = localStorage.getItem("access");
    if (!token) return;
    api.get("/auth/me/").then(r => setUser(r.data)).catch(() => localStorage.clear());
  }, []);

  return <Ctx.Provider value={{ user, login, logout }}>{children}</Ctx.Provider>;
}
export const useAuth = () => useContext(Ctx);
