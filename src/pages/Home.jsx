import React from 'react';
import Category from '../components/Category';
import Restaurants from '../components/Restaurants';

const Home = ({ searchQuery }) => {
    return (
        <div className='flex-1'>
            <Category />
            <Restaurants searchQuery={searchQuery} />
        </div>
    );
};

export default Home;
