import React, { useEffect, useState } from 'react';
import { HiH1 } from 'react-icons/hi2';
import ToyCard from './ToyCard';

const PopularToys = () => {
    const [data,setdata]=useState([]);

    useEffect(()=>{
      fetch('/Data1.json') .then(res=>res.json())
      .then(data=>setdata(data))
    },[])
    return (
        <div>
        <h1 className="text-2xl text-center text-[#239EAB] font-bold mb-6">
  Popular Toys
</h1>

          <div className='grid  grid-cols-1 md:grid-cols-3 gap-1 md:gap-y-4 mb-4'>
          
         {
            data.map(toy=> <ToyCard toy={toy}></ToyCard>)
            
         }
        </div>
        </div>
    );
};

export default PopularToys;