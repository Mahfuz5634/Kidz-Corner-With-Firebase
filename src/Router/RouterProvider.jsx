import { createBrowserRouter } from "react-router";
import MainLayout from "../Components/MainLayout";
import { Component } from "react";
import Home from "../Components/Home";
import LoginPage from "../Pages/LoginPage";
import RegisterPage from "../Pages/RegisterPage";
import Profile from "../Pages/Profile";
import PrivateRoute from "./PrivateRoute";
import CardDetails from "../Pages/CardDetails";

export const router =createBrowserRouter([
    {
        path:'/',
        Component:MainLayout,
        children:[
           {
            index:true,
            Component:Home,
        
           },
           {
            path:'/login',
            Component:LoginPage
           },
           {
            path:'/register',
            Component:RegisterPage
           },
           {
            path:'/myprofile',
            element:<PrivateRoute><Profile></Profile></PrivateRoute>
           },
           {
            path:'/card-details/:id',
            element:<PrivateRoute><CardDetails></CardDetails></PrivateRoute>
           }
        ]

    }
])