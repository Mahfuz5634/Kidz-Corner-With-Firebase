import React from 'react';
import Slider from '../Pages/Slider';
import PopularToys from '../Pages/PopularToys';
import JustCheck from '../Pages/JustCheck';


const Home = () => {
    return (
        <div  className='container mx-auto'>
           <title>Kidz-Corner-Home</title>
            <Slider></Slider>
            <PopularToys></PopularToys>
        </div>
    );
};

export default Home;