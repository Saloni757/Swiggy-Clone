import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaUser, FaEnvelope, FaLock, FaPhone, FaEye, FaEyeSlash } from 'react-icons/fa';

const SignUp = ({ setUser }) => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        } else if (formData.name.trim().length < 2) {
            newErrors.name = 'Name must be at least 2 characters';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }

        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
            newErrors.phone = 'Please enter a valid 10-digit phone number';
        }

        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }

        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        return newErrors;
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        if (errors[name]) setErrors({ ...errors, [name]: '' });
    };

    const handleSignUp = (e) => {
        e.preventDefault();
        const newErrors = validateForm();

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setLoading(true);

        // Simulate API call
        setTimeout(() => {
            try {
                // Get existing users
                const storedUsers = JSON.parse(localStorage.getItem('swiggy_users') || '[]');

                // Check if email already exists
                if (storedUsers.some(u => u.email === formData.email)) {
                    setErrors({ form: 'Email already registered. Please sign in instead.' });
                    setLoading(false);
                    return;
                }

                // Create new user
                const newUser = {
                    id: Date.now(),
                    name: formData.name,
                    email: formData.email,
                    phone: formData.phone,
                    password: formData.password,
                    createdAt: new Date().toISOString()
                };

                // Save user
                storedUsers.push(newUser);
                localStorage.setItem('swiggy_users', JSON.stringify(storedUsers));

                // Log user in
                const { password, ...userWithoutPassword } = newUser;
                localStorage.setItem('swiggy_current_user', JSON.stringify(userWithoutPassword));
                setUser(userWithoutPassword);

                setLoading(false);
                navigate('/');
            } catch (error) {
                setErrors({ form: 'Something went wrong. Please try again.' });
                setLoading(false);
            }
        }, 1000);
    };

    return (
        <div className='min-h-screen bg-gradient-to-br from-orange-50 to-orange-100 flex items-center justify-center px-4 py-8'>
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
                        <h1 className='text-3xl font-bold text-gray-800 mb-2'>Create Account</h1>
                        <p className='text-gray-600'>Join us and get delicious food delivered</p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSignUp} className='space-y-4'>
                        {/* Form Error */}
                        {errors.form && (
                            <div className='bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg'>
                                {errors.form}
                            </div>
                        )}

                        {/* Name Field */}
                        <div>
                            <label className='block text-gray-700 font-semibold mb-2'>Full Name</label>
                            <div className='flex items-center border-2 border-gray-300 rounded-lg px-4 py-3 focus-within:border-orange-500 transition-colors'>
                                <FaUser className='text-gray-400 mr-3' />
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    placeholder="John Doe"
                                    className='flex-1 outline-none text-gray-700'
                                />
                            </div>
                            {errors.name && (
                                <p className='text-red-600 text-sm mt-1'>{errors.name}</p>
                            )}
                        </div>

                        {/* Email Field */}
                        <div>
                            <label className='block text-gray-700 font-semibold mb-2'>Email Address</label>
                            <div className='flex items-center border-2 border-gray-300 rounded-lg px-4 py-3 focus-within:border-orange-500 transition-colors'>
                                <FaEnvelope className='text-gray-400 mr-3' />
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    placeholder="your@email.com"
                                    className='flex-1 outline-none text-gray-700'
                                />
                            </div>
                            {errors.email && (
                                <p className='text-red-600 text-sm mt-1'>{errors.email}</p>
                            )}
                        </div>

                        {/* Phone Field */}
                        <div>
                            <label className='block text-gray-700 font-semibold mb-2'>Phone Number</label>
                            <div className='flex items-center border-2 border-gray-300 rounded-lg px-4 py-3 focus-within:border-orange-500 transition-colors'>
                                <FaPhone className='text-gray-400 mr-3' />
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    placeholder="9876543210"
                                    className='flex-1 outline-none text-gray-700'
                                />
                            </div>
                            {errors.phone && (
                                <p className='text-red-600 text-sm mt-1'>{errors.phone}</p>
                            )}
                        </div>

                        {/* Password Field */}
                        <div>
                            <label className='block text-gray-700 font-semibold mb-2'>Password</label>
                            <div className='flex items-center border-2 border-gray-300 rounded-lg px-4 py-3 focus-within:border-orange-500 transition-colors'>
                                <FaLock className='text-gray-400 mr-3' />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleInputChange}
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

                        {/* Confirm Password Field */}
                        <div>
                            <label className='block text-gray-700 font-semibold mb-2'>Confirm Password</label>
                            <div className='flex items-center border-2 border-gray-300 rounded-lg px-4 py-3 focus-within:border-orange-500 transition-colors'>
                                <FaLock className='text-gray-400 mr-3' />
                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleInputChange}
                                    placeholder="Confirm your password"
                                    className='flex-1 outline-none text-gray-700'
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className='text-gray-400 hover:text-gray-600'
                                >
                                    {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                                </button>
                            </div>
                            {errors.confirmPassword && (
                                <p className='text-red-600 text-sm mt-1'>{errors.confirmPassword}</p>
                            )}
                        </div>

                        {/* Terms */}
                        <p className='text-xs text-gray-600 text-center'>
                            By signing up, you agree to our Terms & Conditions
                        </p>

                        {/* Sign Up Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className='w-full bg-orange-500 text-white font-bold py-3 rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
                        >
                            {loading ? 'Creating Account...' : 'Create Account'}
                        </button>
                    </form>

                    {/* Sign In Link */}
                    <p className='text-center text-gray-600 mt-6'>
                        Already have an account?{' '}
                        <Link to="/signin" className='text-orange-500 hover:text-orange-600 font-bold'>
                            Sign In
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SignUp;
