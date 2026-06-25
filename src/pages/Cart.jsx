import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Trash2, ShoppingBag, Plus, Minus } from 'lucide-react'; // Icons add kiye
import { Link } from 'react-router-dom';

const Cart = () => {
    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCart();
    }, []);

    // Quantity Increment/Decrement Function
    const updateQuantity = async (cartItemId, operation) => {
        try {
            const token = localStorage.getItem('token');
            await axios.put(`http://localhost:8080/api/cart/update-quantity/${cartItemId}/${operation}`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchCart(); // UI refresh karne ke liye
        } catch (error) {
            console.error("Error updating quantity:", error);
        }
    };

    const handleRemoveItem = async (cartItemId) => {
        try {
            const token = localStorage.getItem('token');
            await axios.delete(`http://localhost:8080/api/cart/remove/${cartItemId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchCart();
            alert("Item removed from cart");
        } catch (error) {
            console.error("Error removing item:", error);
        }
    };

    const fetchCart = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get('http://localhost:8080/api/cart/user', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setCart(response.data);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching cart:", error);
            setLoading(false);
        }
    };

    if (loading) return <div className="text-center mt-20 text-white text-2xl">Loading your cart...</div>;

    if (!cart || !cart.items || cart.items.length === 0) {
        return (
            <div className="h-screen flex flex-col items-center justify-center bg-amber-600 text-white">
                <ShoppingBag size={ 100 } className="mb-5 opacity-50" />
                <h2 className="text-3xl font-bold">Your cart is empty!</h2>
                <Link to="/" className="mt-5 bg-white text-amber-600 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-all">
                    Go Explore Menu
                </Link>
            </div>
        );
    }

    const handlePlaceOrder = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.post('http://localhost:8080/api/orders/place', {}, {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (response.status === 201 || response.status === 200) {
                // 1. Alert sirf ek baar dikhao
                alert("🎉 Order Placed Successfully!");

              window.location.href = '/my-orders';
                
            }
        } catch (error) {
            // 4. Alert sirf tab dikhao jab response status success NA HO
            console.error("Order Error:", error);
            alert(error.response?.data?.message || "Failed to place order. Please check your cart.");
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-5 md:p-20">
            <h1 className="text-4xl font-bold mb-10 text-gray-800">Your Food Bucket</h1>

            <div className="flex flex-col lg:flex-row gap-10">
                {/* Items List */ }
                <div className="grow">
                    { cart.items.map((item) => (
                        <div key={ item.id } className="bg-white p-5 rounded-2xl shadow-md mb-5 flex items-center justify-between transition-transform hover:scale-[1.01]">
                            <div className="flex items-center gap-5">
                                <img
                                    src={item.menuItem?.imageUrl ? `http://localhost:8080${item.menuItem.imageUrl}` : 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200'}
                                    alt={item.menuItem.name}
                                    className="w-20 h-20 rounded-xl object-cover"
                                />
                                <div>
                                    <h3 className="text-xl font-bold text-gray-800">{ item.menuItem.name }</h3>
                                    <p className="text-gray-500 text-sm line-clamp-1 mb-2">{ item.menuItem.description }</p>

                                    {/* Quantity Controls - Yahan add kiya hai */ }
                                    <div className="flex items-center gap-3 bg-gray-100 w-fit px-2 py-1 rounded-lg border border-gray-200">
                                        <button
                                            onClick={ () => updateQuantity(item.id, 'minus') }
                                            className="p-1 hover:bg-gray-200 rounded-md text-orange-600 transition-colors"
                                        >
                                            <Minus size={ 16 } strokeWidth={ 3 } />
                                        </button>

                                        <span className="font-bold text-gray-800 w-5 text-center">{ item.quantity }</span>

                                        <button
                                            onClick={ () => updateQuantity(item.id, 'plus') }
                                            className="p-1 hover:bg-gray-200 rounded-md text-orange-600 transition-colors"
                                        >
                                            <Plus size={ 16 } strokeWidth={ 3 } />
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-col items-end gap-3">
                                <span className="text-lg font-bold">₹{ item.price }</span>
                                <button onClick={ () => handleRemoveItem(item.id) } className="text-red-500 hover:bg-red-50 p-2 rounded-full transition-colors">
                                    <Trash2 size={ 20 } />
                                </button>
                            </div>
                        </div>
                    )) }
                </div>

                {/* Bill Summary */ }
                <div className="w-full lg:w-1/3 bg-white p-8 rounded-3xl shadow-lg h-fit border-t-8 border-orange-500">
                    <h2 className="text-2xl font-bold mb-5 border-b pb-3 text-gray-800">Bill Details</h2>
                    <div className="flex justify-between mb-3 text-gray-600">
                        <span>Item Total</span>
                        <span>₹{ cart.totalAmount }</span>
                    </div>
                    <div className="flex justify-between mb-3 text-gray-600">
                        <span>Delivery Fee</span>
                        <span className="text-green-600 font-medium">FREE</span>
                    </div>
                    <div className="flex justify-between mt-5 pt-5 border-t text-2xl font-black text-gray-800">
                        <span>Total Pay</span>
                        <span>₹{ cart.totalAmount }</span>
                    </div>
                    <button onClick={ handlePlaceOrder } className="w-full bg-orange-500 text-white mt-8 py-4 rounded-2xl font-bold text-xl hover:bg-orange-600 active:scale-95 transition-all shadow-orange-200 shadow-lg">
                        Proceed to Checkout
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Cart;