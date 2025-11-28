import React, { useState } from 'react';
import { FaChevronDown, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';

const Help = () => {
    const [expandedFaq, setExpandedFaq] = useState(0);

    const faqs = [
        {
            id: 1,
            question: "How do I place an order?",
            answer: "Simply search for a restaurant or cuisine, select items from the menu, add them to your cart, and proceed to checkout. You can track your order in real-time!"
        },
        {
            id: 2,
            question: "What are the delivery charges?",
            answer: "Delivery charges vary based on your location and restaurant distance. You'll see the exact charges before confirming your order."
        },
        {
            id: 3,
            question: "How long does delivery take?",
            answer: "Delivery time depends on the restaurant and your location. Most orders are delivered within 30-45 minutes. You can see the estimated time before ordering."
        },
        {
            id: 4,
            question: "Can I schedule an order for later?",
            answer: "Yes! During checkout, you can select a preferred delivery time. Just make sure it's at least 2 hours from the current time."
        },
        {
            id: 5,
            question: "What if my order is delayed?",
            answer: "If your order is delayed, you can contact our support team through the app. We offer refunds or credits for late deliveries."
        },
        {
            id: 6,
            question: "Can I cancel my order?",
            answer: "Yes, you can cancel orders if the restaurant hasn't started preparing them. Cancellation through the app is instant and you'll get a full refund."
        },
        {
            id: 7,
            question: "How do I use promo codes?",
            answer: "During checkout, enter your promo code in the 'Promo Code' field. The discount will be applied instantly if the code is valid for your order."
        },
        {
            id: 8,
            question: "Is cash on delivery available?",
            answer: "Yes, we offer Cash on Delivery for most orders. You can select this payment method at checkout. Some restaurants may have specific payment restrictions."
        }
    ];

    const toggleFaq = (id) => {
        setExpandedFaq(expandedFaq === id ? null : id);
    };

    return (
        <div className='min-h-screen bg-gray-50'>
            <div className='max-w-[1000px] mx-auto py-8 px-4'>
                {/* Header */}
                <div className='mb-12'>
                    <h1 className='text-4xl font-bold mb-4'>Help & Support</h1>
                    <p className='text-gray-600 text-lg'>We're here to help. Find answers to common questions</p>
                </div>

                {/* Contact Cards */}
                <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-12'>
                    {/* Phone Support */}
                    <div className='bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow'>
                        <FaPhone className='text-4xl text-orange-500 mb-4 mx-auto' />
                        <h3 className='text-lg font-bold mb-2'>Call Us</h3>
                        <p className='text-gray-600 mb-3'>Available 24/7</p>
                        <p className='text-xl font-bold text-orange-500'>1800-123-4567</p>
                    </div>

                    {/* Email Support */}
                    <div className='bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow'>
                        <FaEnvelope className='text-4xl text-orange-500 mb-4 mx-auto' />
                        <h3 className='text-lg font-bold mb-2'>Email Us</h3>
                        <p className='text-gray-600 mb-3'>Response within 2 hours</p>
                        <p className='text-sm font-bold text-orange-500'>support@swiggy.com</p>
                    </div>

                    {/* Live Chat */}
                    <div className='bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow'>
                        <FaClock className='text-4xl text-orange-500 mb-4 mx-auto' />
                        <h3 className='text-lg font-bold mb-2'>Live Chat</h3>
                        <p className='text-gray-600 mb-3'>Instant support</p>
                        <button className='px-6 py-2 bg-orange-500 text-white rounded-lg font-semibold hover:bg-orange-600 transition-colors'>
                            Start Chat
                        </button>
                    </div>
                </div>

                {/* FAQs Section */}
                <div className='bg-white rounded-lg shadow-md overflow-hidden'>
                    <div className='bg-orange-500 text-white p-6'>
                        <h2 className='text-2xl font-bold'>Frequently Asked Questions</h2>
                    </div>

                    <div className='divide-y'>
                        {faqs.map(faq => (
                            <div key={faq.id} className='border-b last:border-b-0'>
                                <button
                                    onClick={() => toggleFaq(faq.id)}
                                    className='w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors'
                                >
                                    <h3 className='text-lg font-semibold text-left text-gray-800'>
                                        {faq.question}
                                    </h3>
                                    <FaChevronDown
                                        className={`text-orange-500 transition-transform ${expandedFaq === faq.id ? 'rotate-180' : ''
                                            }`}
                                    />
                                </button>

                                {expandedFaq === faq.id && (
                                    <div className='px-6 pb-4 text-gray-600 bg-gray-50'>
                                        {faq.answer}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Additional Help */}
                <div className='mt-12 bg-white rounded-lg shadow-md p-8'>
                    <h2 className='text-2xl font-bold mb-4'>Can't find what you're looking for?</h2>
                    <p className='text-gray-600 mb-4'>
                        Our support team is always ready to help. Contact us through any of the channels above and we'll get back to you as soon as possible.
                    </p>
                    <button className='px-8 py-3 bg-orange-500 text-white rounded-lg font-bold hover:bg-orange-600 transition-colors'>
                        Contact Support
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Help;
