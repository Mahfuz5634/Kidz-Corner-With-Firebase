import React, { useEffect, useState } from 'react';
import {createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut} from "firebase/auth";
import { AuthContext } from './AuthContext';
import { app } from '../Firebase/firebase.config';

const auth = getAuth(app)


const AuthProvider = ({children}) => {
    const [user,setuser]=useState(null);
    const [loading, setLoading] = useState(true);
    const [email,setemail]=useState('');

    const SignInFunc=(email,password)=>{
        return createUserWithEmailAndPassword(auth,email,password)
    }
    const LogInFunc =(email,password)=>{
      return signInWithEmailAndPassword(auth,email,password)
    }

    const LogOutFunc =()=>{
       return signOut(auth);
    }

    useEffect(()=>{
       const unsubscribe=onAuthStateChanged(auth,(curUSer)=>{
            setuser(curUSer);
            setLoading(false);
       })
       return ()=>{
         unsubscribe();
       }
    },[])

    const AuthData={
      auth,
      SignInFunc,
      LogInFunc,
      user,
      setuser,
      LogOutFunc,
      loading,
      setemail,
      email,
    }
    return <AuthContext value={AuthData} >{children}</AuthContext>
    
};

export default AuthProvider;