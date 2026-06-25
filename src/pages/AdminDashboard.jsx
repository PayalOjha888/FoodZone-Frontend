import React, { useState, useEffect } from 'react';
import { PlusCircle, TrendingUp, ClipboardList, Utensils } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import AdminSidebar from '../components/AdminSidebar';
import RestaurantCard from '../components/RestaurantCard';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [restaurants, setRestaurants] = useState([]);
    const [stats, setStats] = useState({ totalRevenue: 0, activeOrders: 0, restaurantCount: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const token = localStorage.getItem('token');
                const headers = { Authorization: `Bearer ${token}` };

                const [restaurantsRes, statsRes] = await Promise.all([
                    axios.get('http://localhost:8080/api/admin/restaurants/my-restaurants', { headers }),
                    axios.get('http://localhost:8080/api/admin/dashboard/stats', { headers }),
                ]);

                setRestaurants(restaurantsRes.data);
                setStats(statsRes.data);
            } catch (error) {
                console.error('Error fetching admin dashboard:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchDashboardData();
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row pt-24 md:pt-28">
            <AdminSidebar />

            <main className="flex-1 md:ml-64 p-6 md:p-12 pt-28 md:pt-6">
                <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
                    <div>
                        <h2 className="text-4xl font-black text-gray-800 tracking-tight">Welcome, Admin!</h2>
                        <p className="text-gray-500 font-medium">Manage your food business effortlessly.</p>
                    </div>
                    <button
                        onClick={() => navigate('/admin/add-restaurant')}
                        className="bg-black text-white px-8 py-4 rounded-2xl flex items-center gap-2 font-bold hover:bg-green-600 transition-all shadow-xl active:scale-95"
                    >
                        <PlusCircle size={20} /> Add Restaurant
                    </button>
                </header>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    <div className="bg-white p-6 rounded-4xl shadow-sm border border-gray-100 flex items-center gap-5">
                        <div className="bg-green-100 p-4 rounded-2xl text-green-600"><TrendingUp /></div>
                        <div>
                            <p className="text-gray-400 text-sm font-bold uppercase tracking-wider">Total Revenue</p>
                            <h3 className="text-2xl font-black text-gray-800">₹{stats.totalRevenue?.toFixed(2) ?? '0.00'}</h3>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-4xl shadow-sm border border-gray-100 flex items-center gap-5">
                        <div className="bg-blue-100 p-4 rounded-2xl text-blue-600"><ClipboardList /></div>
                        <div>
                            <p className="text-gray-400 text-sm font-bold uppercase tracking-wider">Active Orders</p>
                            <h3 className="text-2xl font-black text-gray-800">{stats.activeOrders ?? 0}</h3>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-4xl shadow-sm border border-gray-100 flex items-center gap-5">
                        <div className="bg-orange-100 p-4 rounded-2xl text-orange-600"><Utensils /></div>
                        <div>
                            <p className="text-gray-400 text-sm font-bold uppercase tracking-wider">My Restaurants</p>
                            <h3 className="text-2xl font-black text-gray-800">{stats.restaurantCount ?? restaurants.length}</h3>
                        </div>
                    </div>
                </div>

                <h3 className="text-2xl font-black text-gray-800 mb-6 px-2">Registered Outlets</h3>

                {loading ? (
                    <div className="flex justify-center items-center h-40">
                        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-green-600"></div>
                    </div>
                ) : restaurants.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                        {restaurants.map((res) => (
                            <RestaurantCard key={res.id} res={res} />
                        ))}
                    </div>
                ) : (
                    <div className="bg-white p-12 rounded-[3rem] shadow-sm border-gray-200 border-dashed border-2 flex flex-col items-center justify-center text-center">
                        <Utensils size={48} className="text-gray-200 mb-4" />
                        <p className="text-gray-400 font-bold text-lg">No restaurants registered yet.</p>
                        <button
                            onClick={() => navigate('/admin/add-restaurant')}
                            className="mt-4 text-green-600 font-bold hover:underline"
                        >
                            Click here to add your first restaurant
                        </button>
                    </div>
                )}
            </main>
        </div>
    );
};

export default AdminDashboard;
