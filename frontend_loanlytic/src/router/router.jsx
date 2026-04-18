import { createBrowserRouter } from "react-router-dom";
import AppLayout from "../layouts/app-layout";
import AuthLayout from "../layouts/auth-layout";
import NotFoundError from "../pages/error/not-found";
import Login from "../pages/auth/login-page";
import Register from "../pages/auth/register-page";

const router = createBrowserRouter([

    // AUTHENTICATION PAGES LIKE LOGIN AND REGISTER
    {
        path: '/',
        element: <AuthLayout />,
        children: [
            {
                path: '/login',
                element: <Login />
            },

            {
                path: '/account-creation',
                element: <Register />
            }
        ]
    },

    // MAIN APPLICATION PAGES
    {
        path: '/',
        element: <AppLayout />,
        children: [
            {
                path: '/dashboard',
                element: ''
            }
        ]
    },

    {
        path: '*',
        element: <NotFoundError />,
    }

]);

export default router;
