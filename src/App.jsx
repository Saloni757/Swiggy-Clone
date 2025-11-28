import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import RestaurantDetail from './pages/RestaurantDetail.jsx'
import Offers from './pages/Offers.jsx'
import Help from './pages/Help.jsx'
import Cart from './pages/Cart.jsx'
import SignIn from './pages/SignIn.jsx'
import SignUp from './pages/SignUp.jsx'

const App = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [user, setUser] = useState(null);

  // Check if user is already logged in on mount
  useEffect(() => {
    const currentUser = localStorage.getItem('swiggy_current_user');
    if (currentUser) {
      setUser(JSON.parse(currentUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('swiggy_current_user');
    setUser(null);
  };

  return (
    <Router>
      <div className='bg-gray-50 min-h-screen flex flex-col'>
        <Header
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          user={user}
          onLogout={handleLogout}
        />
        <Routes>
          <Route path="/" element={<Home searchQuery={searchQuery} />} />
          <Route path="/restaurant/:id" element={<RestaurantDetail />} />
          <Route path="/offers" element={<Offers />} />
          <Route path="/help" element={<Help />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/signin" element={<SignIn setUser={setUser} />} />
          <Route path="/signup" element={<SignUp setUser={setUser} />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App
