import React from 'react';
import Slider from '../Pages/Slider';
import PopularToys from '../Pages/PopularToys';


const Home = () => {
    return (
        <div className='container mx-auto'>
            <Slider></Slider>
            <PopularToys></PopularToys>
        </div>
    );
};

export default Home;