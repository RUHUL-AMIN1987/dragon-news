import { createBrowserRouter } from "react-router";
import HomeLayout from "../layout/HomeLayout";
import Home from "../page/Home";
import CategoriesNews from "../page/CategoriesNews";
import Login from "../page/Login";
import Register from "../page/Register";
import AuthLayout from "../layout/AuthLayout";

const router = createBrowserRouter([
    {
        path:"/",
        element:<HomeLayout></HomeLayout>,
        children:[
            {
                path:"/",
                element:<Home></Home>,
            },
            {
                path:"category/:id",
                element:<CategoriesNews></CategoriesNews>,
                loader: () =>fetch('/news.json'),
            },
        ]
    },
    {
        path:"/auth",
        element:<AuthLayout></AuthLayout>,
        children:[
            {
                path:"login",
                element:<Login></Login> 
            },
            {
                path:"register",
                element:<Register></Register>
            }
        ]
    },
    {
        path:"/news",
        element:<h2>News Layout</h2>
    },
    {
        path:"/*",
        element:<h2>Error 404 Layout</h2>
    }
]);

export default router;
