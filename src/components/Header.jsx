
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { RxCaretDown } from "react-icons/rx";
import { CiSearch } from "react-icons/ci";
import { CiDiscount1 } from "react-icons/ci";
import { IoHelpBuoyOutline } from "react-icons/io5";
import { PiSignIn } from "react-icons/pi"
import { CiShoppingCart } from "react-icons/ci";
import { FaUser, FaSignOutAlt } from 'react-icons/fa';

const Header = ({ searchQuery, setSearchQuery, user, onLogout }) => {
    const navigate = useNavigate();
    const [toggle, setToggle] = useState(false);
    const [selectedLocation, setSelectedLocation] = useState("Ratanada");
    const [showLocationDropdown, setShowLocationDropdown] = useState(false);
    const [showUserDropdown, setShowUserDropdown] = useState(false);

    const locations = [
        "Ratanada",
        "Sardarpura",
        "Shastri Nagar",
        "Chopsani Housing Board",
        "Rawaton Ka Bass",
        "New Jodhpur",
        "Subhash Chandra Bose Nagar",
        "Chopasni Housing Board"
    ];

    const showSideMenu = () => {
        console.log("clicked");
        setToggle(true)
    }
    const hideSideMenu = () => {
        setToggle(false);
    }

    const handleLocationSelect = (location) => {
        setSelectedLocation(location);
        setShowLocationDropdown(false);
    };

    const links = [
        {
            name: 'Search',
            icon: <CiSearch />,
            path: '/'
        },
        {
            name: 'Offers',
            icon: <CiDiscount1 />,
            sup: "New",
            path: '/offers'
        },
        {
            name: 'Help',
            icon: <IoHelpBuoyOutline />,
            path: '/help'
        },
        {
            name: 'Cart',
            icon: <CiShoppingCart />,
            path: '/cart'
        }
    ]

    return (
        <div >
            <div className='black-overlay w-full h-full fixed duration-500' onClick={hideSideMenu}
                style={{
                    opacity: toggle ? '1' : '0',
                    visibility: toggle ? 'visible' : 'hidden'
                }}>

                <div onClick={(e) => {
                    e.stopPropagation();
                }} className='w-[500px] bg-white h-full absolute duration-[400]'
                    style={{
                        left: toggle ? '0%' : '-100%'
                    }}
                >

                </div>

            </div>
            <header className="bg-white text-[#686b78] shadow-lg sticky top-0 z-50">
                <div className='max-w-[1200px] mx-auto flex items-center justify-between px-4 py-3'>
                    {/* Logo */}
                    <Link to="/" className='flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity'>
                        <div className='w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl'>
                            S
                        </div>
                        <span className='font-bold text-2xl text-orange-500'>wiggy</span>
                    </Link>

                    {/* Location Dropdown */}
                    <div className='flex items-center gap-2 relative'>
                        <span className='font-bold border-b-4 border-black cursor-pointer hover:text-orange-500'>
                            {selectedLocation}
                        </span>
                        <span className='text-gray-600 text-sm'>Rajasthan, India</span>
                        <div
                            onClick={() => setShowLocationDropdown(!showLocationDropdown)}
                            className='text-xl text-[#fc8019] font-bold ml-2 p-2 hover:bg-gray-200 rounded-full cursor-pointer'
                        >
                            <RxCaretDown className="text-xl text-[#fc8019]" />
                        </div>

                        {/* Location Dropdown Menu */}
                        {showLocationDropdown && (
                            <div className='absolute top-full left-0 mt-2 bg-white border border-gray-300 rounded-lg shadow-xl w-[200px] z-50'>
                                {locations.map((location, index) => (
                                    <div
                                        key={index}
                                        onClick={() => handleLocationSelect(location)}
                                        className='px-4 py-2 hover:bg-orange-100 cursor-pointer text-sm border-b border-gray-200 last:border-b-0'
                                    >
                                        {location}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Search Bar */}
                    <div className='flex-1 mx-8'>
                        <div className='flex items-center bg-gray-100 rounded-lg px-4 py-2'>
                            <CiSearch className='text-gray-500 text-xl' />
                            <input
                                type="text"
                                placeholder="Search for restaurants or food..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onKeyPress={(e) => {
                                    if (e.key === 'Enter') {
                                        console.log("Search:", searchQuery);
                                    }
                                }}
                                className='bg-transparent outline-none w-full ml-2 text-sm'
                            />
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav className='flex gap-8 list-none font-semibold text-[16px] items-center'>
                        {
                            links.map(
                                (link, index) => {
                                    return (
                                        <Link
                                            key={index}
                                            to={link.path}
                                            className='flex hover:text-[#fc8019] cursor-pointer items-center gap-2 transition-colors'
                                        >
                                            {link.icon}
                                            {link.name}
                                            <sup>{link.sup}</sup>
                                        </Link>
                                    )
                                }
                            )
                        }

                        {/* User Authentication Section */}
                        {user ? (
                            <div className='relative'>
                                <button
                                    onClick={() => setShowUserDropdown(!showUserDropdown)}
                                    className='flex items-center gap-2 hover:text-[#fc8019] transition-colors'
                                >
                                    <FaUser className='text-[20px]' />
                                    <span className='text-[14px]'>{user.name}</span>
                                </button>

                                {showUserDropdown && (
                                    <div className='absolute right-0 top-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50 w-48'>
                                        <Link
                                            to='/profile'
                                            className='block px-4 py-2 hover:bg-gray-100 text-gray-800'
                                            onClick={() => setShowUserDropdown(false)}
                                        >
                                            My Profile
                                        </Link>
                                        <Link
                                            to='/orders'
                                            className='block px-4 py-2 hover:bg-gray-100 text-gray-800'
                                            onClick={() => setShowUserDropdown(false)}
                                        >
                                            My Orders
                                        </Link>
                                        <button
                                            onClick={() => {
                                                onLogout();
                                                setShowUserDropdown(false);
                                            }}
                                            className='w-full text-left px-4 py-2 hover:bg-gray-100 text-gray-800 border-t border-gray-200 flex items-center gap-2'
                                        >
                                            <FaSignOutAlt /> Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className='flex gap-4'>
                                <Link
                                    to='/signin'
                                    className='flex hover:text-[#fc8019] cursor-pointer items-center gap-2 transition-colors'
                                >
                                    <FaUser />
                                    Sign In
                                </Link>
                            </div>
                        )}
                    </nav>
                </div>

            </header>
        </div>
    )
}

export default Header
