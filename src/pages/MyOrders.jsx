import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Package, XCircle, Clock, CheckCircle } from 'lucide-react';

const MyOrders = () => {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const fetchOrders = async () => {
            const token = localStorage.getItem('token');
            const response = await axios.get('http://localhost:8080/api/orders/my-orders', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setOrders(response.data.reverse()); // Naye orders upar dikhane ke liye
        };
        fetchOrders();
    }, []);

    const handleCancelOrder = async (orderId) => {
        if (!window.confirm("Kyu? Khana nahi khana? Cancel kar dein?")) return;
        try {
            const token = localStorage.getItem('token');
            await axios.put(`http://localhost:8080/api/orders/cancel/${orderId}`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            window.location.reload(); // Refresh to show cancelled status
        } catch (error) {
            alert("Cannot cancel this order!");
        }
    };

    const getStatusStyle = (status) => {
        switch (status) {
            case 'PENDING': return 'text-amber-600 bg-amber-50 border-amber-200';
            case 'CANCELLED': return 'text-red-600 bg-red-50 border-red-200';
            default: return 'text-green-600 bg-green-50 border-green-200';
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-5 md:p-20">
            <h1 className="text-3xl font-black mb-10">My Orders</h1>
            <div className="space-y-6">
                { orders.map((order) => (
                    <div key={ order.id } className="bg-white p-6 rounded-3xl shadow-lg border border-gray-100 mb-6">
                        {/* Upper Part: Order Info */ }
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b pb-4 mb-4">
                            <div className="flex items-center gap-4">
                                <div className="p-4 bg-orange-100 rounded-2xl text-orange-600">
                                    <Package size={ 30 } />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">Order #{ order.id }</h3>
                                    <p className="text-gray-500 text-sm">{ new Date(order.created_at).toLocaleString() }</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-2xl font-black text-gray-800">₹{ order.total_amount }</p>
                                <span className={ `px-4 py-1.5 rounded-full border text-sm font-bold ${getStatusStyle(order.status)}` }>
                                    { order.status }
                                </span>
                            </div>
                        </div>

                        {/* Lower Part: Items List (Naya Section) */ }
                        <div className="space-y-3">
                            <p className="text-sm font-bold text-gray-400 uppercase tracking-wider">Items Ordered:</p>
                            { order.orderItems && order.orderItems.map((item) => (
                                <div key={ item.id } className="flex justify-between items-center bg-gray-50 p-3 rounded-xl">
                                    <div className="flex items-center gap-3">
                                        <span className="bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-md">
                                            { item.quantity }x
                                        </span>
                                        <span className="font-semibold text-gray-700">{ item.menuItems.name }</span>
                                    </div>
                                    <span className="text-gray-500 font-medium">₹{ item.menuItems.price } each</span>
                                </div>
                            )) }
                        </div>

                        {/* Action Buttons */ }
                        { order.status === 'PENDING' && (
                            <button
                                onClick={ () => handleCancelOrder(order.id) }
                                className="mt-4 w-full md:w-auto flex items-center justify-center gap-2 text-red-500 border border-red-100 hover:bg-red-50 py-2 px-6 rounded-xl transition-all font-semibold"
                            >
                                <XCircle size={ 18 } /> Cancel Order
                            </button>
                        ) }
                    </div>
                )) }
            </div>
        </div>
    );
};

export default MyOrders;