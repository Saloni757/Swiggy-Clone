import React, { useState } from 'react';
import { FaShoppingCart, FaArrowLeft } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
    const navigate = useNavigate();
    const [cartItems, setCartItems] = useState([
        { id: 1, name: "Margherita Pizza", price: 299, quantity: 2, restaurant: "Pizza Hut" },
        { id: 2, name: "Pepperoni Pizza", price: 399, quantity: 1, restaurant: "Pizza Hut" },
        { id: 3, name: "Garlic Bread", price: 99, quantity: 1, restaurant: "Pizza Hut" }
    ]);

    const [promoCode, setPromoCode] = useState("");
    const [promoApplied, setPromoApplied] = useState(false);

    const removeItem = (id) => {
        setCartItems(cartItems.filter(item => item.id !== id));
    };

    const updateQuantity = (id, quantity) => {
        if (quantity === 0) {
            removeItem(id);
        } else {
            setCartItems(cartItems.map(item =>
                item.id === id ? { ...item, quantity } : item
            ));
        }
    };

    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryCharge = 50;
    const tax = Math.round(subtotal * 0.05);
    const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
    const total = subtotal + deliveryCharge + tax - discount;

    const handlePromoCode = () => {
        if (promoCode.toUpperCase() === "SAVE10") {
            setPromoApplied(true);
        } else {
            alert("Invalid promo code");
        }
    };

    return (
        <div className='min-h-screen bg-gray-50'>
            {/* Back Button */}
            <div className='bg-white shadow-md p-4 sticky top-16 z-40'>
                <button
                    onClick={() => navigate('/')}
                    className='flex items-center gap-2 text-orange-500 font-semibold hover:text-orange-600'
                >
                    <FaArrowLeft /> Continue Shopping
                </button>
            </div>

            <div className='max-w-[1200px] mx-auto py-8 px-4'>
                {/* Header */}
                <div className='mb-8 flex items-center gap-3'>
                    <FaShoppingCart className='text-3xl text-orange-500' />
                    <h1 className='text-4xl font-bold'>Shopping Cart</h1>
                </div>

                {cartItems.length === 0 ? (
                    <div className='bg-white rounded-lg shadow-md p-12 text-center'>
                        <FaShoppingCart className='text-6xl text-gray-300 mb-4 mx-auto' />
                        <h2 className='text-2xl font-bold mb-4 text-gray-700'>Your cart is empty</h2>
                        <p className='text-gray-600 mb-6'>Add items to your cart and order delicious food</p>
                        <button
                            onClick={() => navigate('/')}
                            className='px-8 py-3 bg-orange-500 text-white rounded-lg font-bold hover:bg-orange-600'
                        >
                            Order Now
                        </button>
                    </div>
                ) : (
                    <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
                        {/* Cart Items */}
                        <div className='lg:col-span-2'>
                            <div className='bg-white rounded-lg shadow-md overflow-hidden'>
                                {/* Restaurant Section */}
                                <div className='border-b'>
                                    <div className='bg-gray-50 px-6 py-4 font-bold text-gray-800'>
                                        Pizza Hut
                                    </div>
                                    <div className='divide-y'>
                                        {cartItems.map(item => (
                                            <div key={item.id} className='px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors'>
                                                <div className='flex-1'>
                                                    <h3 className='font-semibold text-lg mb-1'>{item.name}</h3>
                                                    <p className='text-orange-500 font-bold'>₹{item.price}</p>
                                                </div>

                                                <div className='flex items-center gap-3'>
                                                    <div className='flex items-center border border-gray-300 rounded-lg'>
                                                        <button
                                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                            className='px-3 py-2 hover:bg-gray-100'
                                                        >
                                                            −
                                                        </button>
                                                        <span className='px-4 py-2 font-semibold'>{item.quantity}</span>
                                                        <button
                                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                            className='px-3 py-2 hover:bg-gray-100'
                                                        >
                                                            +
                                                        </button>
                                                    </div>

                                                    <div className='text-right min-w-16'>
                                                        <p className='font-bold'>₹{item.price * item.quantity}</p>
                                                    </div>

                                                    <button
                                                        onClick={() => removeItem(item.id)}
                                                        className='px-4 py-2 text-red-500 font-semibold hover:bg-red-50 rounded'
                                                    >
                                                        Remove
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div className='lg:col-span-1'>
                            <div className='bg-white rounded-lg shadow-md p-6 sticky top-32'>
                                <h3 className='text-xl font-bold mb-6'>Order Summary</h3>

                                {/* Promo Code */}
                                <div className='mb-6 border-b pb-6'>
                                    <div className='flex gap-2 mb-2'>
                                        <input
                                            type="text"
                                            placeholder="Enter promo code"
                                            value={promoCode}
                                            onChange={(e) => setPromoCode(e.target.value)}
                                            className='flex-1 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-orange-500'
                                        />
                                        <button
                                            onClick={handlePromoCode}
                                            className='px-4 py-2 bg-orange-100 text-orange-600 rounded font-semibold hover:bg-orange-200 transition-colors'
                                        >
                                            Apply
                                        </button>
                                    </div>
                                    {promoApplied && (
                                        <p className='text-green-600 text-sm font-semibold'>✓ SAVE10 applied! 10% discount</p>
                                    )}
                                    <p className='text-xs text-gray-500 mt-2'>Try "SAVE10" for 10% off</p>
                                </div>

                                {/* Price Breakdown */}
                                <div className='space-y-3 mb-6'>
                                    <div className='flex justify-between text-sm'>
                                        <span className='text-gray-600'>Subtotal</span>
                                        <span className='font-semibold'>₹{subtotal}</span>
                                    </div>
                                    <div className='flex justify-between text-sm'>
                                        <span className='text-gray-600'>Delivery Charge</span>
                                        <span className='font-semibold'>₹{deliveryCharge}</span>
                                    </div>
                                    <div className='flex justify-between text-sm'>
                                        <span className='text-gray-600'>Tax (5%)</span>
                                        <span className='font-semibold'>₹{tax}</span>
                                    </div>
                                    {discount > 0 && (
                                        <div className='flex justify-between text-sm text-green-600'>
                                            <span>Discount (10%)</span>
                                            <span className='font-semibold'>−₹{discount}</span>
                                        </div>
                                    )}
                                </div>

                                {/* Total */}
                                <div className='border-t-2 pt-4 mb-6'>
                                    <div className='flex justify-between mb-4'>
                                        <span className='text-lg font-bold'>Total</span>
                                        <span className='text-2xl font-bold text-orange-500'>₹{total}</span>
                                    </div>
                                </div>

                                {/* Checkout Button */}
                                <button className='w-full bg-orange-500 text-white font-bold py-3 rounded-lg hover:bg-orange-600 transition-colors'>
                                    Proceed to Checkout
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Cart;
