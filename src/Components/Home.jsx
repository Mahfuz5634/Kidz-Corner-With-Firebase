import React from 'react';
import Slider from '../Pages/Slider';
import PopularToys from '../Pages/PopularToys';
import UpcomingEvents from '../Pages/UpcomingEvent';
import CustomerReviews from '../Pages/CustomerReviews';



const Home = () => {
    return (
        <div  className='container mx-auto'>
           <title>Kidz-Corner-Home</title>
            <Slider></Slider>
            <PopularToys></PopularToys>
            <UpcomingEvents></UpcomingEvents>
            <CustomerReviews></CustomerReviews>
        </div>
    );
};

export default Home;