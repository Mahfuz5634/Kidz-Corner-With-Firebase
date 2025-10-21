import React from 'react';
import Navbar from '../Pages/Navbar';
import Footer from '../Pages/Footer';
import { Outlet } from 'react-router';


const MainLayout = () => {
    return (
        <div>
            <Navbar></Navbar>
            <div className='min-h-screen flex flex-1'>
                 <Outlet></Outlet>
            </div>
            <Footer></Footer>        
        </div>
    );
};

export default MainLayout;