import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";

export default function App() {
  const wrap = { maxWidth: 960, margin: "0 auto", padding: "16px" };
  return (
    <div>
      <Navbar />
      <main style={wrap}>
        <Outlet />
      </main>
    </div>
  );
}
