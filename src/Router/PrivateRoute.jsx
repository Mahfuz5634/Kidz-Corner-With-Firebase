import React, { useContext } from 'react';
import { AuthContext } from '../ContextApi/AuthContext';
import { Navigate, useLocation } from 'react-router';

const PrivateRoute = ({children}) => {
    const {user}=useContext(AuthContext);
    const location =useLocation();
   
    if(user){
        return children;
    }
    else{
         return <Navigate state={location.pathname} to={'/login'}></Navigate>
    }
};

export default PrivateRoute;