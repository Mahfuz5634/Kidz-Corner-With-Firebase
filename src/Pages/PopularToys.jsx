import React, { useEffect, useState } from 'react';
import { HiH1 } from 'react-icons/hi2';

const PopularToys = () => {
    const [data,setdata]=useState([]);

    useEffect(()=>{
      fetch('/Data1.json') .then(res=>res.json())
      .then(data=>setdata(data))
    },[])
    return (
        <div>
         {
            data.map(data=> <h1>{data.toyId}</h1>
            )
         }
        </div>
    );
};

export default PopularToys;