import { createBrowserRouter } from "react-router";
import MainLayout from "../Components/MainLayout";
import Home from "../Components/Home";
import LoginPage from "../Pages/LoginPage";
import RegisterPage from "../Pages/RegisterPage";
import Profile from "../Pages/Profile";
import PrivateRoute from "./PrivateRoute";
import CardDetails from "../Pages/CardDetails";
import ForgetPass from "../Pages/ForgetPass";
import OrderHistory from "../Pages/OrderHistory";
import NotFound from "../Pages/NotFound";

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'login',
        element: <LoginPage />,
      },
      {
        path: 'register',
        element: <RegisterPage />,
      },
      {
        path: 'myprofile',
        element: <PrivateRoute><Profile /></PrivateRoute>,
      },
      {
        path: 'card-details/:id',
        element: <PrivateRoute><CardDetails /></PrivateRoute>,
      },
      {
        path: 'forget-pass',
        element: <ForgetPass />,
      },
      {
        path: 'orders',
        element: <PrivateRoute><OrderHistory /></PrivateRoute>,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);
