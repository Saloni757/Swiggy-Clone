import React, { useState } from 'react';
import { FaTag, FaClock, FaMapMarkerAlt } from 'react-icons/fa';

const Offers = () => {
    const [selectedFilter, setSelectedFilter] = useState('all');

    const offers = [
        {
            id: 1,
            title: "Pizza Hut",
            offer: "Items at ₹179",
            discount: "40% OFF",
            minOrder: "Min Order: ₹179",
            validUntil: "Valid until Dec 31",
            category: "food",
            image: "2b4f62d606d1b2bfba9ba9e5386fabb7.jpeg"
        },
        {
            id: 2,
            title: "Janta Sweet Home",
            offer: "₹50 OFF ABOVE ₹199",
            discount: "25% OFF",
            minOrder: "Min Order: ₹199",
            validUntil: "Valid until Dec 28",
            category: "dessert",
            image: "75d0b3ebeb56fe2484c944e94cac7a8d.jpeg"
        },
        {
            id: 3,
            title: "McDonald's",
            offer: "₹70 OFF ABOVE ₹249",
            discount: "30% OFF",
            minOrder: "Min Order: ₹249",
            validUntil: "Valid until Dec 25",
            category: "food",
            image: "535fc9f9c135f7982317bbb6a64a1ffc.jpeg"
        },
        {
            id: 4,
            title: "NIC Ice Creams",
            offer: "₹100 OFF ABOVE ₹499",
            discount: "20% OFF",
            minOrder: "Min Order: ₹499",
            validUntil: "Valid until Jan 5",
            category: "dessert",
            image: "w7ndo1dkkk6kf4qfz2p1.jpeg"
        },
        {
            id: 5,
            title: "The Good Bowl",
            offer: "₹15 OFF ABOVE ₹179",
            discount: "35% OFF",
            minOrder: "Min Order: ₹179",
            validUntil: "Valid until Dec 30",
            category: "food",
            image: "6e04be27387483a7c00444f8e8241108.jpeg"
        },
        {
            id: 6,
            title: "Kajal's Cake",
            offer: "Special Discount Today",
            discount: "50% OFF",
            minOrder: "No Min Order",
            validUntil: "Valid until Today 11:59 PM",
            category: "dessert",
            image: "2a41aa363a8ae1e98a4cce95c2d0c589.jpeg"
        }
    ];

    const filteredOffers = selectedFilter === 'all'
        ? offers
        : offers.filter(offer => offer.category === selectedFilter);

    return (
        <div className='min-h-screen bg-gray-50'>
            <div className='max-w-[1200px] mx-auto py-8 px-4'>
                {/* Header */}
                <div className='mb-8'>
                    <h1 className='text-4xl font-bold mb-4'>🎉 Amazing Offers & Deals</h1>
                    <p className='text-gray-600 text-lg'>Get amazing discounts on your favorite restaurants</p>
                </div>

                {/* Filter Buttons */}
                <div className='flex gap-4 mb-8 flex-wrap'>
                    <button
                        onClick={() => setSelectedFilter('all')}
                        className={`px-6 py-2 rounded-full font-semibold transition-colors ${selectedFilter === 'all'
                                ? 'bg-orange-500 text-white'
                                : 'bg-white text-gray-700 border border-gray-300 hover:border-orange-500'
                            }`}
                    >
                        All Offers
                    </button>
                    <button
                        onClick={() => setSelectedFilter('food')}
                        className={`px-6 py-2 rounded-full font-semibold transition-colors ${selectedFilter === 'food'
                                ? 'bg-orange-500 text-white'
                                : 'bg-white text-gray-700 border border-gray-300 hover:border-orange-500'
                            }`}
                    >
                        🍕 Food
                    </button>
                    <button
                        onClick={() => setSelectedFilter('dessert')}
                        className={`px-6 py-2 rounded-full font-semibold transition-colors ${selectedFilter === 'dessert'
                                ? 'bg-orange-500 text-white'
                                : 'bg-white text-gray-700 border border-gray-300 hover:border-orange-500'
                            }`}
                    >
                        🍰 Desserts
                    </button>
                </div>

                {/* Offers Grid */}
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                    {filteredOffers.map(offer => (
                        <div key={offer.id} className='bg-white rounded-lg shadow-md hover:shadow-xl transition-all overflow-hidden cursor-pointer'>
                            {/* Offer Image */}
                            <div className='relative h-48 overflow-hidden bg-gray-200'>
                                <img
                                    src={`http://localhost:5001/images/images/${offer.image}`}
                                    alt={offer.title}
                                    className='w-full h-full object-cover hover:scale-110 transition-transform duration-300'
                                />
                                {/* Discount Badge */}
                                <div className='absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-full font-bold text-sm'>
                                    {offer.discount}
                                </div>
                            </div>

                            {/* Offer Details */}
                            <div className='p-4'>
                                <h3 className='text-lg font-bold mb-2'>{offer.title}</h3>

                                {/* Offer Tag */}
                                <div className='flex items-center gap-2 mb-3 bg-orange-100 text-orange-700 p-2 rounded'>
                                    <FaTag className='text-sm' />
                                    <span className='font-semibold text-sm'>{offer.offer}</span>
                                </div>

                                {/* Offer Info */}
                                <div className='space-y-2 text-sm text-gray-600 mb-4'>
                                    <div className='flex items-center gap-2'>
                                        <FaClock className='text-gray-400' />
                                        <span>{offer.minOrder}</span>
                                    </div>
                                    <div className='flex items-center gap-2'>
                                        <FaMapMarkerAlt className='text-gray-400' />
                                        <span className='text-xs'>{offer.validUntil}</span>
                                    </div>
                                </div>

                                {/* Claim Button */}
                                <button className='w-full bg-orange-500 text-white font-bold py-2 rounded-lg hover:bg-orange-600 transition-colors'>
                                    Claim Offer
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredOffers.length === 0 && (
                    <div className='text-center py-12'>
                        <p className='text-gray-500 text-xl'>No offers available in this category</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Offers;
