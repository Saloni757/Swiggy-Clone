import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaMapMarkerAlt, FaStar, FaClock } from "react-icons/fa";

export default function Restaurants({ searchQuery = "" }) {
    const [restaurants, setRestaurants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [imageErrors, setImageErrors] = useState({});

    const fetchRestaurants = async () => {
        try {
            setLoading(true);
            const response = await fetch("http://localhost:5001/restaurants");
            if (!response.ok) {
                console.error("API Error:", response.status);
                return;
            }
            const data = await response.json();
            setRestaurants(data);
        } catch (error) {
            console.error("Failed to fetch restaurants:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleImageError = (index) => {
        setImageErrors(prev => ({ ...prev, [index]: true }));
    };

    useEffect(() => {
        fetchRestaurants();
    }, []);

    // Filter restaurants based on search query
    const filteredRestaurants = restaurants.filter(restaurant => {
        const searchLower = searchQuery.toLowerCase();
        return (
            restaurant.title.toLowerCase().includes(searchLower) ||
            restaurant.name.toLowerCase().includes(searchLower) ||
            restaurant.place.toLowerCase().includes(searchLower)
        );
    });

    if (loading) {
        return <div className="text-center py-8 text-gray-600">Loading restaurants...</div>;
    }

    return (
        <div className='max-w-[1200px] mx-auto py-8'>
            <div className='text-[25px] font-bold mb-6'>
                {searchQuery ? `Search Results for "${searchQuery}"` : 'Top Restaurants'}
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                {filteredRestaurants.length > 0 ? (
                    filteredRestaurants.map((restaurant, index) => (
                        <Link
                            key={index}
                            to={`/restaurant/${index}`}
                            className='bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer overflow-hidden no-underline'
                        >
                            <div
                                className='h-full'
                            >
                                {/* Restaurant Image */}
                                <div className='relative overflow-hidden bg-gray-200 h-[200px]'>
                                    {!imageErrors[index] ? (
                                        <img
                                            src={`http://localhost:5001/images/images/${restaurant.image}`}
                                            alt={restaurant.title}
                                            className='w-full h-full object-cover hover:scale-105 transition-transform duration-300'
                                            onError={() => handleImageError(index)}
                                        />
                                    ) : (
                                        <div className='w-full h-full flex items-center justify-center bg-gray-300'>
                                            <span className='text-gray-600'>Image not found</span>
                                        </div>
                                    )}
                                    <div className='absolute top-2 right-2 bg-white rounded-full px-2 py-1 text-sm font-bold text-gray-700'>
                                        {restaurant.offer}
                                    </div>
                                </div>

                                {/* Restaurant Info */}
                                <div className='p-4'>
                                    <h3 className='text-lg font-bold text-gray-800 mb-1'>{restaurant.title}</h3>

                                    {/* Rating and Time */}
                                    <div className='flex items-center gap-4 mb-2 text-sm'>
                                        <div className='flex items-center gap-1'>
                                            <FaStar className='text-orange-500' />
                                            <span className='font-semibold'>{restaurant.rating}</span>
                                        </div>
                                        <div className='flex items-center gap-1'>
                                            <FaClock className='text-gray-500' />
                                            <span>{restaurant.minTime}-{restaurant.maxTime} mins</span>
                                        </div>
                                    </div>

                                    {/* Cuisine Type */}
                                    <p className='text-gray-600 text-sm mb-2'>{restaurant.name}</p>

                                    {/* Location */}
                                    <div className='flex items-center gap-1 text-gray-500 text-sm'>
                                        <FaMapMarkerAlt className='text-gray-400' />
                                        <span>{restaurant.place}</span>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))
                ) : (
                    <div className='col-span-3 text-center py-8'>
                        <p className='text-gray-500 text-lg'>
                            {searchQuery
                                ? `No restaurants found for "${searchQuery}". Try another search!`
                                : "No restaurants found"}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}