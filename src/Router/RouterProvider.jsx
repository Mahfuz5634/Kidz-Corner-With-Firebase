import { createBrowserRouter } from "react-router";
import MainLayout from "../Components/MainLayout";
import { Component } from "react";
import Home from "../Components/Home";

export const router =createBrowserRouter([
    {
        path:'/',
        Component:MainLayout,
        children:[
           {
            index:true,
            Component:Home,
        
           } 
        ]

    }
])