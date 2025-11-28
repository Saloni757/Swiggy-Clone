import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';

const SignIn = ({ setUser }) => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const validateForm = () => {
        const newErrors = {};

        if (!email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = 'Please enter a valid email';
        }

        if (!password) {
            newErrors.password = 'Password is required';
        } else if (password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }

        return newErrors;
    };

    const handleSignIn = (e) => {
        e.preventDefault();
        const newErrors = validateForm();

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setLoading(true);

        // Simulate API call
        setTimeout(() => {
            // Get stored users from localStorage
            const storedUsers = JSON.parse(localStorage.getItem('swiggy_users') || '[]');
            const user = storedUsers.find(u => u.email === email && u.password === password);

            if (user) {
                // Remove password before storing in session
                const { password, ...userWithoutPassword } = user;
                localStorage.setItem('swiggy_current_user', JSON.stringify(userWithoutPassword));
                setUser(userWithoutPassword);
                setLoading(false);
                navigate('/');
            } else {
                setErrors({ form: 'Invalid email or password' });
                setLoading(false);
            }
        }, 1000);
    };

    return (
        <div className='min-h-screen bg-gradient-to-br from-orange-50 to-orange-100 flex items-center justify-center px-4'>
            <div className='w-full max-w-md'>
                {/* Card */}
                <div className='bg-white rounded-lg shadow-2xl p-8'>
                    {/* Header */}
                    <div className='text-center mb-8'>
                        <div className='flex items-center justify-center gap-2 mb-4'>
                            <div className='w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-2xl'>
                                S
                            </div>
                            <span className='font-bold text-3xl text-orange-500'>wiggy</span>
                        </div>
                        <h1 className='text-3xl font-bold text-gray-800 mb-2'>Sign In</h1>
                        <p className='text-gray-600'>Welcome back! Order delicious food</p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSignIn} className='space-y-4'>
                        {/* Form Error */}
                        {errors.form && (
                            <div className='bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg'>
                                {errors.form}
                            </div>
                        )}

                        {/* Email Field */}
                        <div>
                            <label className='block text-gray-700 font-semibold mb-2'>Email Address</label>
                            <div className='flex items-center border-2 border-gray-300 rounded-lg px-4 py-3 focus-within:border-orange-500 transition-colors'>
                                <FaEnvelope className='text-gray-400 mr-3' />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                        if (errors.email) setErrors({ ...errors, email: '' });
                                    }}
                                    placeholder="your@email.com"
                                    className='flex-1 outline-none text-gray-700'
                                />
                            </div>
                            {errors.email && (
                                <p className='text-red-600 text-sm mt-1'>{errors.email}</p>
                            )}
                        </div>

                        {/* Password Field */}
                        <div>
                            <label className='block text-gray-700 font-semibold mb-2'>Password</label>
                            <div className='flex items-center border-2 border-gray-300 rounded-lg px-4 py-3 focus-within:border-orange-500 transition-colors'>
                                <FaLock className='text-gray-400 mr-3' />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => {
                                        setPassword(e.target.value);
                                        if (errors.password) setErrors({ ...errors, password: '' });
                                    }}
                                    placeholder="Enter your password"
                                    className='flex-1 outline-none text-gray-700'
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className='text-gray-400 hover:text-gray-600'
                                >
                                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                                </button>
                            </div>
                            {errors.password && (
                                <p className='text-red-600 text-sm mt-1'>{errors.password}</p>
                            )}
                        </div>

                        {/* Forgot Password */}
                        <div className='text-right'>
                            <a href="#" className='text-orange-500 hover:text-orange-600 font-semibold text-sm'>
                                Forgot Password?
                            </a>
                        </div>

                        {/* Sign In Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className='w-full bg-orange-500 text-white font-bold py-3 rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2'
                        >
                            {loading ? 'Signing in...' : 'Sign In'}
                        </button>
                    </form>

                    {/* Divider */}
                    <div className='my-6 flex items-center'>
                        <div className='flex-1 h-px bg-gray-300'></div>
                        <span className='px-4 text-gray-600'>or</span>
                        <div className='flex-1 h-px bg-gray-300'></div>
                    </div>

                    {/* Demo Credentials */}
                    <div className='bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6'>
                        <p className='text-sm font-semibold text-blue-900 mb-2'>Demo Credentials:</p>
                        <p className='text-xs text-blue-800'>Email: <span className='font-mono font-bold'>demo@swiggy.com</span></p>
                        <p className='text-xs text-blue-800'>Password: <span className='font-mono font-bold'>demo123</span></p>
                    </div>

                    {/* Sign Up Link */}
                    <p className='text-center text-gray-600'>
                        Don't have an account?{' '}
                        <Link to="/signup" className='text-orange-500 hover:text-orange-600 font-bold'>
                            Sign Up
                        </Link>
                    </p>
                </div>

                {/* Features */}
                <div className='mt-8 grid grid-cols-3 gap-4'>
                    <div className='bg-white rounded-lg p-4 text-center shadow-md'>
                        <p className='text-2xl mb-2'>🚀</p>
                        <p className='text-xs text-gray-600 font-semibold'>Quick Delivery</p>
                    </div>
                    <div className='bg-white rounded-lg p-4 text-center shadow-md'>
                        <p className='text-2xl mb-2'>🍽️</p>
                        <p className='text-xs text-gray-600 font-semibold'>Best Restaurants</p>
                    </div>
                    <div className='bg-white rounded-lg p-4 text-center shadow-md'>
                        <p className='text-2xl mb-2'>💰</p>
                        <p className='text-xs text-gray-600 font-semibold'>Great Deals</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignIn;
