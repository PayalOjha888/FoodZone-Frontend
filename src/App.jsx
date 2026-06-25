import React, { useState } from 'react'
import { Route, Routes, Navigate } from 'react-router-dom'
import { jwtDecode } from "jwt-decode";
import Navbar from './components/Navbar' // Navbar import karna mat bhulna
import Home from './pages/Home'
import UserLogin from './pages/UserLogin'
import Registration from './pages/Registration'
import RestaurantMenu from './pages/RestaurantMenu'
import Cart from './pages/Cart'
import MyOrders from './pages/MyOrders'
import UserProfile from './pages/UserProfile'
import AdminDashboard from './pages/AdminDashboard'
import AddRestaurant from './pages/AddRestaurant'
import MyRestaurants from './pages/MyRestaurants'
import AdminOrders from './pages/AdminOrders'
import ManageMenu from './pages/ManageMenu'
import AboutUs from './pages/AboutUs'
import HelpSupport from './pages/HelpSupport'
import TermsConditions from './pages/TermsConditions'

// --- Admin Protection Logic ---
const AdminRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  if (!token) return <Navigate to="/user/auth/login" />;

  try {
    const decoded = jwtDecode(token);
    console.log("Current user is : ", decoded);
    
    const role = decoded.role || decoded.authorities;
    if (role !== 'ROLE_ADMIN') {
      return <Navigate to="/" />; // Agar admin nahi hai toh Home bhej do
    }
    return children;
  } catch (e) {
    return <Navigate to="/user/auth/login" />;
  }
};

const App = () => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Navbar ko yahan rakha hai taaki har page par dikhe aur Search kaam kare */ }
      <Navbar setSearchQuery={ setSearchQuery } />

      <div className='pt-0'>
        <Routes>
        {/* Public Routes */ }
        <Route path='/' element={ <Home searchQuery={searchQuery} setSearchQuery={setSearchQuery} /> } />
        <Route path='/user/auth/login' element={ <UserLogin /> } />
        <Route path='/user/auth/register' element={ <Registration /> } />
        <Route path='/restaurant/:id' element={ <RestaurantMenu /> } />

        {/* Customer Only Routes */ }
        <Route path='/cart' element={ <Cart /> } />
        <Route path='/my-orders' element={ <MyOrders /> } />
        <Route path='/my-profile' element={ <UserProfile /> } />
        <Route path='/about-us' element={ <AboutUs /> } />
        <Route path='/help-support' element={ <HelpSupport /> } />
        <Route path='/terms-and-conditions' element={ <TermsConditions /> } />

        {/* Admin Only Protected Routes */ }
        <Route
          path="/admin/dashboard"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/add-restaurant"
          element={
            <AdminRoute>
              <AddRestaurant />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/my-restaurants"
          element={
            <AdminRoute>
              <MyRestaurants />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/orders"
          element={
            <AdminRoute>
              <AdminOrders />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/restaurant/:id/menu"
          element={
            <AdminRoute>
              <ManageMenu />
            </AdminRoute>
          }
        />

        {/* Wrong URL handle karne ke liye */ }
        <Route path="*" element={ <Navigate to="/" /> } />
      </Routes>
      </div>
    </div>
  )
}

export default App