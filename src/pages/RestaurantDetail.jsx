import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaMapMarkerAlt, FaStar, FaClock, FaArrowLeft } from 'react-icons/fa';
import { AiOutlineShoppingCart } from 'react-icons/ai';

const RestaurantDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [cart, setCart] = useState([]);

    // Mock restaurant data - in real app this would come from API
    const restaurant = {
        id: id,
        title: "Pizza Hut",
        rating: 4.2,
        minTime: 30,
        maxTime: 40,
        name: "Pizzas",
        place: "New Jodhpur",
        image: "2b4f62d606d1b2bfba9ba9e5386fabb7.jpeg",
        offer: "Items at ₹179",
        description: "The world's largest pizza company. Serving delicious pizzas with a variety of toppings.",
        menu: [
            { id: 1, name: "Margherita Pizza", price: 299, description: "Classic pizza with tomato and mozzarella" },
            { id: 2, name: "Pepperoni Pizza", price: 399, description: "Loaded with pepperoni and cheese" },
            { id: 3, name: "Veggie Supreme", price: 349, description: "Fresh vegetables on a crispy crust" },
            { id: 4, name: "Chicken Tikka", price: 449, description: "Indian spiced chicken pizza" },
            { id: 5, name: "Garlic Bread", price: 99, description: "Crispy garlic bread" },
            { id: 6, name: "Coca Cola", price: 79, description: "Cold beverage" },
        ]
    };

    const addToCart = (item) => {
        const existingItem = cart.find(c => c.id === item.id);
        if (existingItem) {
            setCart(cart.map(c => c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c));
        } else {
            setCart([...cart, { ...item, quantity: 1 }]);
        }
    };

    const removeFromCart = (itemId) => {
        const item = cart.find(c => c.id === itemId);
        if (item.quantity === 1) {
            setCart(cart.filter(c => c.id !== itemId));
        } else {
            setCart(cart.map(c => c.id === itemId ? { ...c, quantity: c.quantity - 1 } : c));
        }
    };

    const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    return (
        <div className='min-h-screen bg-gray-50'>
            {/* Back Button */}
            <div className='bg-white shadow-md p-4 sticky top-16 z-40'>
                <button
                    onClick={() => navigate('/')}
                    className='flex items-center gap-2 text-orange-500 font-semibold hover:text-orange-600'
                >
                    <FaArrowLeft /> Back to Restaurants
                </button>
            </div>

            <div className='max-w-[1200px] mx-auto py-8 px-4'>
                {/* Restaurant Header */}
                <div className='bg-white rounded-lg shadow-lg overflow-hidden mb-8'>
                    <div className='h-[300px] overflow-hidden bg-gray-300'>
                        <img
                            src={`http://localhost:5001/images/images/${restaurant.image}`}
                            alt={restaurant.title}
                            className='w-full h-full object-cover'
                        />
                    </div>

                    <div className='p-8'>
                        <h1 className='text-4xl font-bold mb-2'>{restaurant.title}</h1>
                        <p className='text-gray-600 mb-4'>{restaurant.description}</p>

                        <div className='flex flex-wrap gap-6 mb-6'>
                            <div className='flex items-center gap-2'>
                                <FaStar className='text-orange-500' />
                                <span className='font-semibold text-lg'>{restaurant.rating}</span>
                            </div>
                            <div className='flex items-center gap-2'>
                                <FaClock className='text-gray-500' />
                                <span>{restaurant.minTime}-{restaurant.maxTime} mins</span>
                            </div>
                            <div className='flex items-center gap-2'>
                                <FaMapMarkerAlt className='text-gray-400' />
                                <span>{restaurant.place}</span>
                            </div>
                            <div className='bg-orange-100 text-orange-700 px-4 py-2 rounded-full font-semibold'>
                                {restaurant.offer}
                            </div>
                        </div>
                    </div>
                </div>

                <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
                    {/* Menu Section */}
                    <div className='lg:col-span-2'>
                        <h2 className='text-2xl font-bold mb-6'>Menu</h2>
                        <div className='space-y-4'>
                            {restaurant.menu.map(item => (
                                <div key={item.id} className='bg-white rounded-lg shadow-md p-6 flex justify-between items-center hover:shadow-lg transition-shadow'>
                                    <div className='flex-1'>
                                        <h3 className='text-lg font-semibold mb-1'>{item.name}</h3>
                                        <p className='text-gray-600 text-sm mb-2'>{item.description}</p>
                                        <p className='text-xl font-bold text-orange-500'>₹{item.price}</p>
                                    </div>
                                    <button
                                        onClick={() => addToCart(item)}
                                        className='ml-4 px-6 py-2 bg-orange-500 text-white rounded-lg font-semibold hover:bg-orange-600 transition-colors'
                                    >
                                        Add
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Cart Section */}
                    <div className='lg:col-span-1'>
                        <div className='bg-white rounded-lg shadow-lg p-6 sticky top-32'>
                            <div className='flex items-center gap-2 mb-6'>
                                <AiOutlineShoppingCart className='text-2xl' />
                                <h3 className='text-xl font-bold'>Your Cart</h3>
                            </div>

                            {cart.length === 0 ? (
                                <p className='text-gray-500 text-center py-8'>Cart is empty</p>
                            ) : (
                                <>
                                    <div className='space-y-3 mb-6 max-h-[400px] overflow-y-auto'>
                                        {cart.map(item => (
                                            <div key={item.id} className='flex justify-between items-center border-b pb-3'>
                                                <div className='flex-1'>
                                                    <p className='font-semibold text-sm'>{item.name}</p>
                                                    <p className='text-orange-500 font-bold'>₹{item.price}</p>
                                                </div>
                                                <div className='flex items-center gap-2'>
                                                    <button
                                                        onClick={() => removeFromCart(item.id)}
                                                        className='px-2 py-1 bg-gray-200 rounded hover:bg-gray-300'
                                                    >
                                                        −
                                                    </button>
                                                    <span className='px-3 font-semibold'>{item.quantity}</span>
                                                    <button
                                                        onClick={() => addToCart(item)}
                                                        className='px-2 py-1 bg-gray-200 rounded hover:bg-gray-300'
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className='border-t-2 pt-4'>
                                        <div className='flex justify-between mb-4'>
                                            <span className='font-semibold'>Total:</span>
                                            <span className='text-2xl font-bold text-orange-500'>₹{cartTotal}</span>
                                        </div>
                                        <button className='w-full bg-orange-500 text-white font-bold py-3 rounded-lg hover:bg-orange-600 transition-colors'>
                                            Checkout
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RestaurantDetail;
