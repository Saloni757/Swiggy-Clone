import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className='bg-gray-900 text-gray-300 py-12 mt-12'>
            <div className='max-w-[1200px] mx-auto px-4'>
                {/* Main Footer Content */}
                <div className='grid grid-cols-1 md:grid-cols-4 gap-8 mb-8'>
                    {/* Company Info */}
                    <div>
                        <div className='flex items-center gap-2 mb-4'>
                            <div className='w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl'>
                                S
                            </div>
                            <span className='font-bold text-xl text-orange-500'>wiggy</span>
                        </div>
                        <p className='text-sm text-gray-400'>
                            Swiggy is an online food ordering and delivery platform that connects customers with restaurants.
                        </p>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h4 className='font-bold text-white mb-4'>Company</h4>
                        <ul className='space-y-2 text-sm'>
                            <li className='hover:text-orange-500 cursor-pointer'>About Us</li>
                            <li className='hover:text-orange-500 cursor-pointer'>Careers</li>
                            <li className='hover:text-orange-500 cursor-pointer'>Blog</li>
                            <li className='hover:text-orange-500 cursor-pointer'>Press</li>
                        </ul>
                    </div>

                    {/* For Users */}
                    <div>
                        <h4 className='font-bold text-white mb-4'>For Users</h4>
                        <ul className='space-y-2 text-sm'>
                            <li className='hover:text-orange-500 cursor-pointer'>Help & Support</li>
                            <li className='hover:text-orange-500 cursor-pointer'>Swiggy Corporate</li>
                            <li className='hover:text-orange-500 cursor-pointer'>Delivery & Billing</li>
                            <li className='hover:text-orange-500 cursor-pointer'>FAQs</li>
                        </ul>
                    </div>

                    {/* For Partners */}
                    <div>
                        <h4 className='font-bold text-white mb-4'>For Partners</h4>
                        <ul className='space-y-2 text-sm'>
                            <li className='hover:text-orange-500 cursor-pointer'>Partner with Us</li>
                            <li className='hover:text-orange-500 cursor-pointer'>Partner Hub</li>
                            <li className='hover:text-orange-500 cursor-pointer'>Restaurant Onboarding</li>
                            <li className='hover:text-orange-500 cursor-pointer'>Become a Delivery Partner</li>
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <hr className='border-gray-700 mb-8' />

                {/* Bottom Section */}
                <div className='flex flex-col md:flex-row justify-between items-center'>
                    {/* Social Media */}
                    <div className='flex gap-6 mb-6 md:mb-0'>
                        <a href='#' className='hover:text-orange-500 transition-colors'>
                            <FaFacebook size={20} />
                        </a>
                        <a href='#' className='hover:text-orange-500 transition-colors'>
                            <FaTwitter size={20} />
                        </a>
                        <a href='#' className='hover:text-orange-500 transition-colors'>
                            <FaInstagram size={20} />
                        </a>
                        <a href='#' className='hover:text-orange-500 transition-colors'>
                            <FaLinkedin size={20} />
                        </a>
                    </div>

                    {/* Copyright & Links */}
                    <div className='text-center md:text-right text-sm text-gray-400'>
                        <div className='flex gap-4 justify-center md:justify-end mb-3'>
                            <a href='#' className='hover:text-orange-500'>Privacy Policy</a>
                            <span>|</span>
                            <a href='#' className='hover:text-orange-500'>Terms & Conditions</a>
                            <span>|</span>
                            <a href='#' className='hover:text-orange-500'>Cookie Policy</a>
                        </div>
                        <p>&copy; 2024 Swiggy. All rights reserved.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
