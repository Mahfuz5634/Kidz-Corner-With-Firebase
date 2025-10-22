import React from 'react';
import {createUserWithEmailAndPassword, getAuth} from "firebase/auth";
import { AuthContext } from './AuthContext';
import { app } from '../Firebase/firebase.config';

const auth = getAuth(app)


const AuthProvider = ({children}) => {

    const SignInFunc=(email,password)=>{
        return createUserWithEmailAndPassword(auth,email,password)
    }

    const AuthData={
      auth,
      SignInFunc,
    }
    return <AuthContext value={AuthData} >{children}</AuthContext>
    
};

export default AuthProvider;