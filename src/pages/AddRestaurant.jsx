import React, { useState } from 'react';
import { Store, MapPin, UtensilsCrossed, Clock, Camera, ArrowLeft, Upload, Phone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AddRestaurant = () => {
    const navigate = useNavigate();
    const [restaurantData, setRestaurantData] = useState({
        name: '',
        address: '',
        category: '',
        timing: '',
        contact: ''
    });
    const [imageFile, setImageFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e) => {
        setRestaurantData({ ...restaurantData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setImageFile(file);
        // Preview dikhane ke liye logic
        if (file) {
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!imageFile) {
            alert("Please select a restaurant cover image.");
            return;
        }

        const formData = new FormData();
        const restaurantJson = JSON.stringify({
            name: restaurantData.name,
            address: restaurantData.address,
            category: restaurantData.category,
            timings: restaurantData.timing,
            contact: restaurantData.contact
        });

        formData.append('restaurantJson', new Blob([restaurantJson], { type: 'application/json' }));
        formData.append('imageFile', imageFile);

        try {
            setSubmitting(true);
            const token = localStorage.getItem('token');
            await axios.post('http://localhost:8080/api/admin/restaurants/add', formData, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            alert("Restaurant Added Successfully!");
            navigate('/admin/dashboard');
        } catch (error) {
            console.error("Error adding restaurant:", error);
            const message = error.response?.data?.message || error.response?.data || error.message;
            alert(`Failed to add restaurant: ${message}`);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        // pt-32 add kiya hai navbar overlap fix karne ke liye
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6 pt-32 pb-20">
            <div className="w-full max-w-2xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-100">
                
                {/* Header Section */}
                <div className="bg-black p-8 text-white flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-black">Register Restaurant</h1>
                        <p className="text-gray-400 text-sm">Upload your outlet details and banner</p>
                    </div>
                    <button onClick={() => navigate(-1)} className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-all">
                        <ArrowLeft size={20} />
                    </button>
                </div>

                {/* Form Section */}
                <form onSubmit={handleSubmit} className="p-8 md:p-12 space-y-6">
                    
                    {/* Restaurant Name */}
                    <div className="relative">
                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-4 mb-2 block">Restaurant Name</label>
                        <div className="flex items-center bg-gray-50 rounded-2xl px-5 py-3 border border-transparent focus-within:border-green-500 transition-all">
                            <Store className="text-gray-400 mr-3" size={20} />
                            <input name="name" onChange={handleChange} placeholder="e.g. Pizza Hut" className="bg-transparent w-full outline-none font-semibold text-gray-700" required />
                        </div>
                    </div>

                    {/* Address */}
                    <div className="relative">
                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-4 mb-2 block">Location / Address</label>
                        <div className="flex items-center bg-gray-50 rounded-2xl px-5 py-3 border border-transparent focus-within:border-green-500 transition-all">
                            <MapPin className="text-gray-400 mr-3" size={20} />
                            <input name="address" onChange={handleChange} placeholder="Full address" className="bg-transparent w-full outline-none font-semibold text-gray-700" required />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Category */}
                        <div>
                            <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-4 mb-2 block">Category</label>
                            <div className="flex items-center bg-gray-50 rounded-2xl px-5 py-3 border border-transparent focus-within:border-green-500 transition-all">
                                <UtensilsCrossed className="text-gray-400 mr-3" size={20} />
                                <input name="category" onChange={handleChange} placeholder="e.g. Italian" className="bg-transparent w-full outline-none font-semibold text-gray-700" required />
                            </div>
                        </div>

                        {/* Timing */}
                        <div>
                            <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-4 mb-2 block">Business Hours</label>
                            <div className="flex items-center bg-gray-50 rounded-2xl px-5 py-3 border border-transparent focus-within:border-green-500 transition-all">
                                <Clock className="text-gray-400 mr-3" size={20} />
                                <input name="timing" onChange={handleChange} placeholder="10 AM - 11 PM" className="bg-transparent w-full outline-none font-semibold text-gray-700" required />
                            </div>
                        </div>
                    </div>

                    {/* Contact */}
                    <div className="relative">
                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-4 mb-2 block">Contact Number</label>
                        <div className="flex items-center bg-gray-50 rounded-2xl px-5 py-3 border border-transparent focus-within:border-green-500 transition-all">
                            <Phone className="text-gray-400 mr-3" size={20} />
                            <input name="contact" onChange={handleChange} placeholder="e.g. +91 9876543210" className="bg-transparent w-full outline-none font-semibold text-gray-700" required />
                        </div>
                    </div>

                    {/* Image Upload Area */}
                    <div className="relative">
                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-4 mb-2 block">Restaurant Cover Image</label>
                        <div className="mt-2 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-3xl hover:border-green-500 transition-all bg-gray-50 relative overflow-hidden group">
                            {preview ? (
                                <div className="absolute inset-0 w-full h-full">
                                    <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <p className="text-white font-bold flex items-center gap-2"><Upload size={20}/> Change Image</p>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-1 text-center">
                                    <Camera className="mx-auto h-12 w-12 text-gray-400" />
                                    <div className="flex text-sm text-gray-600">
                                        <label className="relative cursor-pointer bg-white rounded-md font-bold text-green-600 hover:text-green-500 focus-within:outline-none">
                                            <span>Upload a file</span>
                                        </label>
                                        <p className="pl-1">or drag and drop</p>
                                    </div>
                                    <p className="text-xs text-gray-500">PNG, JPG up to 10MB</p>
                                </div>
                            )}
                            <input type='file' name="imageFile" onChange={handleFileChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" required={!preview} />
                        </div>
                    </div>

                    <button type="submit" disabled={submitting} className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-bold py-4 rounded-2xl shadow-lg shadow-green-200 transition-all active:scale-95 text-lg mt-4">
                        {submitting ? 'Registering...' : 'Register My Restaurant'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddRestaurant;