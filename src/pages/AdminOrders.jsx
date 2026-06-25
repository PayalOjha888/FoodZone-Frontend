import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { CheckCircle, XCircle, Truck } from 'lucide-react';
import AdminSidebar from '../components/AdminSidebar';

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get('http://localhost:8080/api/admin/orders', {
                headers: { Authorization: `Bearer ${token}` },
            });
            setOrders(response.data);
        } catch (error) {
            console.error('Error fetching admin orders:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const updateOrderStatus = async (orderId, action) => {
        try {
            const token = localStorage.getItem('token');
            await axios.patch(`http://localhost:8080/api/admin/orders/${orderId}/${action}`, {}, {
                headers: { Authorization: `Bearer ${token}` },
            });
            fetchOrders();
        } catch (error) {
            alert(error.response?.data?.message || `Failed to ${action} order`);
        }
    };

    const getStatusStyle = (status) => {
        switch (status) {
            case 'PENDING': return 'bg-amber-100 text-amber-700';
            case 'CONFIRMED': return 'bg-blue-100 text-blue-700';
            case 'OUT_FOR_DELIVERY': return 'bg-purple-100 text-purple-700';
            case 'DELIVERED': return 'bg-green-100 text-green-700';
            case 'CANCELLED': return 'bg-red-100 text-red-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row pt-24 md:pt-28">
            <AdminSidebar />

            <main className="flex-1 md:ml-64 p-6 md:p-12 pt-28 md:pt-6">
                <header className="mb-10">
                    <h2 className="text-4xl font-black text-gray-800 tracking-tight">All Orders</h2>
                    <p className="text-gray-500 font-medium">Accept, reject, or mark orders as delivered.</p>
                </header>

                {loading ? (
                    <div className="flex justify-center items-center h-40">
                        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-green-600"></div>
                    </div>
                ) : orders.length === 0 ? (
                    <div className="bg-white p-12 rounded-3xl text-center text-gray-400 font-bold">
                        No orders yet for your restaurants.
                    </div>
                ) : (
                    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-gray-50 border-b border-gray-100">
                                    <tr>
                                        <th className="p-4 font-bold text-gray-600">Order ID</th>
                                        <th className="p-4 font-bold text-gray-600">Customer</th>
                                        <th className="p-4 font-bold text-gray-600">Items</th>
                                        <th className="p-4 font-bold text-gray-600">Total</th>
                                        <th className="p-4 font-bold text-gray-600">Status</th>
                                        <th className="p-4 font-bold text-gray-600">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.map((order) => (
                                        <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                                            <td className="p-4 font-bold">#{order.id}</td>
                                            <td className="p-4">
                                                <div className="font-semibold text-gray-800">{order.customerName || 'Customer'}</div>
                                                <div className="text-sm text-gray-500">{order.customerEmail}</div>
                                            </td>
                                            <td className="p-4 text-sm text-gray-600 max-w-xs">
                                                {order.orderItems?.map((item) => (
                                                    <div key={item.id}>
                                                        {item.quantity}x {item.menuItems?.name}
                                                    </div>
                                                ))}
                                            </td>
                                            <td className="p-4 font-bold">₹{order.total_amount}</td>
                                            <td className="p-4">
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusStyle(order.status)}`}>
                                                    {order.status}
                                                </span>
                                            </td>
                                            <td className="p-4">
                                                <div className="flex flex-wrap gap-2">
                                                    {order.status === 'PENDING' && (
                                                        <>
                                                            <button
                                                                onClick={() => updateOrderStatus(order.id, 'accept')}
                                                                className="flex items-center gap-1 px-3 py-1.5 bg-green-600 text-white rounded-lg text-sm font-bold hover:bg-green-700"
                                                            >
                                                                <CheckCircle size={14} /> Accept
                                                            </button>
                                                            <button
                                                                onClick={() => updateOrderStatus(order.id, 'reject')}
                                                                className="flex items-center gap-1 px-3 py-1.5 bg-red-500 text-white rounded-lg text-sm font-bold hover:bg-red-600"
                                                            >
                                                                <XCircle size={14} /> Reject
                                                            </button>
                                                        </>
                                                    )}
                                                    {(order.status === 'CONFIRMED' || order.status === 'OUT_FOR_DELIVERY') && (
                                                        <button
                                                            onClick={() => updateOrderStatus(order.id, 'deliver')}
                                                            className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm font-bold hover:bg-blue-700"
                                                        >
                                                            <Truck size={14} /> Delivered
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default AdminOrders;
