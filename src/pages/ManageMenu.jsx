import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, Plus, Pencil, Trash2, X, Save } from 'lucide-react';
import AdminSidebar from '../components/AdminSidebar';

const ManageMenu = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [restaurant, setRestaurant] = useState(null);
    const [menuItems, setMenuItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        category: '',
        isAvailable: true,
    });
    const [imageFile, setImageFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };

    const fetchData = async () => {
        try {
            const [restaurantRes, menuRes] = await Promise.all([
                axios.get(`http://localhost:8080/api/public/restaurants/${id}`),
                axios.get(`http://localhost:8080/api/admin/menu/restaurant/${id}`, { headers }),
            ]);
            setRestaurant(restaurantRes.data);
            setMenuItems(menuRes.data);
        } catch (error) {
            console.error('Error fetching menu data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [id]);

    const resetForm = () => {
        setFormData({ name: '', description: '', price: '', category: '', isAvailable: true });
        setImageFile(null);
        setPreview(null);
        setEditingItem(null);
        setShowForm(false);
    };

    const openAddForm = () => {
        resetForm();
        setShowForm(true);
    };

    const openEditForm = (item) => {
        setEditingItem(item);
        setFormData({
            name: item.name,
            description: item.description || '',
            price: item.price,
            category: item.category || '',
            isAvailable: item.isAvailable ?? true,
        });
        setPreview(item.imageUrl ? `http://localhost:8080${item.imageUrl}` : null);
        setImageFile(null);
        setShowForm(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);

        const menuItemJson = JSON.stringify({
            name: formData.name,
            description: formData.description,
            price: Number(formData.price),
            category: formData.category,
            isAvailable: formData.isAvailable,
        });

        const formPayload = new FormData();
        formPayload.append('menuItemJson', new Blob([menuItemJson], { type: 'application/json' }));
        if (imageFile) {
            formPayload.append('imageFile', imageFile);
        }

        try {
            if (editingItem) {
                await axios.put(`http://localhost:8080/api/admin/menu/update/${editingItem.id}`, formPayload, { headers });
            } else {
                await axios.post(`http://localhost:8080/api/admin/menu/add/${id}`, formPayload, { headers });
            }
            resetForm();
            fetchData();
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to save menu item');
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (itemId) => {
        if (!window.confirm('Delete this item permanently?')) return;
        try {
            await axios.delete(`http://localhost:8080/api/admin/menu/delete/${itemId}`, { headers });
            fetchData();
        } catch (error) {
            alert('Failed to delete item');
        }
    };

    const getItemImage = (item) => {
        if (item.imageUrl) return `http://localhost:8080${item.imageUrl}`;
        return 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200';
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row pt-24 md:pt-28">
            <AdminSidebar />

            <main className="flex-1 md:ml-64 p-6 md:p-12 pt-28 md:pt-6">
                <button
                    onClick={() => navigate('/admin/my-restaurants')}
                    className="flex items-center gap-2 text-gray-500 hover:text-gray-800 mb-6 font-semibold"
                >
                    <ArrowLeft size={18} /> Back to Restaurants
                </button>

                <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
                    <div>
                        <h2 className="text-4xl font-black text-gray-800 tracking-tight">
                            {restaurant ? `${restaurant.name} Menu` : 'Manage Menu'}
                        </h2>
                        <p className="text-gray-500 font-medium">Add, edit, or remove dishes for this restaurant.</p>
                    </div>
                    <button
                        onClick={openAddForm}
                        className="bg-green-600 text-white px-6 py-3 rounded-2xl flex items-center gap-2 font-bold hover:bg-green-700 transition-all"
                    >
                        <Plus size={20} /> Add Food Item
                    </button>
                </header>

                {showForm && (
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 mb-10">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-black text-gray-800">
                                {editingItem ? 'Edit Food Item' : 'Add New Food Item'}
                            </h3>
                            <button onClick={resetForm} className="text-gray-400 hover:text-gray-600">
                                <X size={20} />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <input
                                placeholder="Name (e.g. Margherita Pizza)"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="bg-gray-50 rounded-xl px-4 py-3 outline-none border border-transparent focus:border-green-500"
                                required
                            />
                            <input
                                placeholder="Category (e.g. Pizza, Burger)"
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                className="bg-gray-50 rounded-xl px-4 py-3 outline-none border border-transparent focus:border-green-500"
                                required
                            />
                            <input
                                type="number"
                                placeholder="Price (₹)"
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                className="bg-gray-50 rounded-xl px-4 py-3 outline-none border border-transparent focus:border-green-500"
                                required
                                min="1"
                            />
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                    const file = e.target.files[0];
                                    setImageFile(file);
                                    if (file) setPreview(URL.createObjectURL(file));
                                }}
                                className="bg-gray-50 rounded-xl px-4 py-3 outline-none"
                                required={!editingItem}
                            />
                            <textarea
                                placeholder="Description"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                className="bg-gray-50 rounded-xl px-4 py-3 outline-none border border-transparent focus:border-green-500 md:col-span-2"
                                rows={3}
                            />
                            {preview && (
                                <div className="md:col-span-2">
                                    <img src={preview} alt="Preview" className="h-32 w-32 object-cover rounded-xl" />
                                </div>
                            )}
                            <div className="md:col-span-2">
                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="bg-black text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-green-600 disabled:opacity-50"
                                >
                                    <Save size={18} />
                                    {submitting ? 'Saving...' : editingItem ? 'Update Item' : 'Add Item'}
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {loading ? (
                    <div className="flex justify-center items-center h-40">
                        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-green-600"></div>
                    </div>
                ) : menuItems.length === 0 ? (
                    <div className="bg-white p-12 rounded-3xl text-center text-gray-400 font-bold">
                        No menu items yet. Click "Add Food Item" to get started.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {menuItems.map((item) => (
                            <div key={item.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
                                <img
                                    src={getItemImage(item)}
                                    alt={item.name}
                                    className="h-44 w-full object-cover"
                                    onError={(e) => {
                                        e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200';
                                    }}
                                />
                                <div className="p-5">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <span className="text-xs font-bold uppercase text-green-600 bg-green-50 px-2 py-1 rounded-full">
                                                {item.category || 'Food'}
                                            </span>
                                            <h4 className="text-lg font-black text-gray-800 mt-2">{item.name}</h4>
                                        </div>
                                        <span className="text-lg font-black text-gray-800">₹{item.price}</span>
                                    </div>
                                    <p className="text-sm text-gray-500 mb-4 line-clamp-2">{item.description}</p>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => openEditForm(item)}
                                            className="flex-1 flex items-center justify-center gap-1 py-2 bg-gray-100 hover:bg-blue-600 hover:text-white rounded-xl font-bold text-sm transition-colors"
                                        >
                                            <Pencil size={14} /> Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(item.id)}
                                            className="flex-1 flex items-center justify-center gap-1 py-2 bg-gray-100 hover:bg-red-500 hover:text-white rounded-xl font-bold text-sm transition-colors"
                                        >
                                            <Trash2 size={14} /> Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
};

export default ManageMenu;
