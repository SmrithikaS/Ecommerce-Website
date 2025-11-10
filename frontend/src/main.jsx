import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { AuthProvider } from "./auth/AuthContext";
import App from "./App";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./auth/ProtectedRoute";
import AdminPanel from "./pages/AdminPanel";
import AdminProducts from "./pages/AdminProduct";

const router = createBrowserRouter([
  { path:"/", element:<App/>, children:[
    { index:true, element:<Home/> },
    { path:"product/:id", element:<ProductDetail/> },
    { path:"cart", element:<Cart/> },
    { path:"checkout", element:<ProtectedRoute><Checkout/></ProtectedRoute> },
    { path:"login", element:<Login/> },
    { path:"register", element:<Register/> },
    { path:"admin", element:<ProtectedRoute admin><AdminPanel/></ProtectedRoute> },
    { path:"admin/products", element:<ProtectedRoute admin><AdminProducts/></ProtectedRoute> },
  ]},
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider><RouterProvider router={router}/></AuthProvider>
  </React.StrictMode>
);
