import Bookform from "../pages/Bookform";
import Home from "../pages/Home";
import Search from "../pages/Search";
import Register from "../pages/register";
import Login from "../pages/login";
import BookDetail from "../pages/bookdetail";
import Layout from "../pages/layouts/Layout";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../contexs/AuthContext";

export default function index() {
  let {user,authReady} = useContext(AuthContext);

  console.log(authReady);
  

  let isAuthenticate = Boolean(user);
  
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "",
          element: isAuthenticate? <Home /> : <Navigate to="/login"/>,
        },
        {
          path: "/books/:id",
          element: isAuthenticate? <BookDetail /> : <Navigate to="/login"/> ,
        },
        {
          path: "/create",
          element: isAuthenticate? <Bookform /> : <Navigate to="/login"/>,
        },
        {
          path: "/edit/:id",
          element: isAuthenticate? <Bookform /> : <Navigate to="/login"/>,
        },
        {
          path: "/search",
          element: isAuthenticate? <Search /> : <Navigate to="/login"/>,
        },
        {
          path: "/register",
          element: !isAuthenticate ? <Register /> : <Navigate to="/"/>,
        },
        {
          path: "/login",
          element: !isAuthenticate? <Login /> : <Navigate to="/"/>,
        },
      ],
    },
  ]);

  return (
    authReady && <RouterProvider router={router} />
  )
}


