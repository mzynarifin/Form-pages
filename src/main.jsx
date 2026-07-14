import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import PageLogin from "./pages/login";
import PageRegister from "./pages/register"
import ErrorPage from "./pages/error"

const router = createBrowserRouter([
    {
        path: "/",
        element: <div>Hello World</div>,
        errorElement: <ErrorPage/>,
    },
    {
        path: "/login",
        element: <PageLogin/>,
    },
    {
        path: "/register",
        element: <PageRegister/>,
    },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <RouterProvider router={router}/>
    </React.StrictMode>,
);
