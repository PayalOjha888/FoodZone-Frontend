import React, { useState, useEffect } from 'react';
import { User, Mail, MapPin, Edit3, ShieldCheck, X, Check, Lock, KeyRound, Camera } from 'lucide-react';
import axios from 'axios';

const UserProfile = () => {
    const [userData, setUserData] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [newName, setNewName] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [showPassField, setShowPassField] = useState(false);

    useEffect(() => {
        fetchUserProfile();
    }, []);

    const fetchUserProfile = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get('http://localhost:8080/user/profile', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setUserData(response.data);
            setNewName(response.data.username);
        } catch (error) {
            console.error("Error fetching profile", error);
        }
    };

    const handleUpdate = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.put('http://localhost:8080/user/update', 
                { username: newName }, 
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setUserData(response.data);
            setIsEditing(false);
            alert("Profile Updated! ✨");
        } catch (error) {
            alert("Update failed");
        }
    };

    const handlePasswordChange = async () => {
        if (!newPassword || newPassword.length < 6) {
            alert("Password must be at least 6 characters!");
            return;
        }
        try {
            const token = localStorage.getItem('token');
            await axios.patch('http://localhost:8080/user/change-password', 
                { password: newPassword }, 
                { headers: { Authorization: `Bearer ${token}` } }
            );
            alert("Password changed successfully! Please login again. 🔐");
            localStorage.removeItem('token');
            window.location.href = '/login';
        } catch (error) {
            alert("Failed to change password.");
        }
    };

    if (!userData) return (
        <div className="flex justify-center items-center min-h-screen">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 md:p-10">
            {/* Main Container: Max-width set kiya hai centering ke liye */}
            <div className="w-full max-w-4xl bg-white rounded-[3rem] shadow-xl shadow-gray-300 overflow-hidden flex flex-col md:flex-row min-h-120">
                
                {/* LEFT SIDEBAR: User Branding */}
                <div className="md:w-2/5 bg-orange-500 p-12 text-white flex flex-col items-center justify-center relative">
                    <div className="relative group">
                        <div className="w-40 h-40 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border-4 border-white/30 shadow-2xl">
                            <User size={80} strokeWidth={1} />
                        </div>
                        <button className="absolute bottom-2 right-2 bg-white text-orange-500 p-2 rounded-full shadow-lg hover:scale-110 transition-transform">
                            <Camera size={18} />
                        </button>
                    </div>
                    
                    <div className="mt-8 text-center">
                        <h2 className="text-3xl font-black tracking-tight">{userData.username}</h2>
                        <span className="inline-flex items-center gap-2 mt-3 px-4 py-1.5 bg-black/10 rounded-full text-sm font-bold backdrop-blur-sm">
                            <ShieldCheck size={16} /> {userData.role}
                        </span>
                    </div>

                    {/* Decorative Element */}
                    <div className="absolute -top-12.5 -left-12.5 w-32 h-32 bg-orange-400 rounded-full blur-3xl opacity-50"></div>
                </div>

                {/* RIGHT CONTENT: Settings & Details */}
                <div className="md:w-3/5 p-8 md:p-16 flex flex-col justify-center">
                    <div className="flex justify-between items-center mb-12">
                        <div>
                            <h1 className="text-4xl font-black text-gray-800">Account</h1>
                            <p className="text-gray-400 font-medium mt-1">Manage your profile & security</p>
                        </div>
                        <button 
                            onClick={() => {
                                if(isEditing) setNewName(userData.username);
                                setIsEditing(!isEditing);
                            }}
                            className={`p-3 rounded-2xl transition-all ${isEditing ? 'bg-red-50 text-red-500' : 'bg-gray-50 text-orange-500 hover:bg-orange-50'}`}
                        >
                            {isEditing ? <X size={24} /> : <Edit3 size={24} />}
                        </button>
                    </div>

                    <div className="space-y-10">
                        {/* NAME ROW */}
                        <div className="group flex items-start gap-6">
                            <div className="p-4 bg-gray-50 rounded-2xl text-gray-400 group-hover:bg-orange-50 group-hover:text-orange-500 transition-colors">
                                <User size={26} />
                            </div>
                            <div className="flex-1 border-b border-gray-100 pb-4">
                                <p className="text-xs font-black text-gray-300 uppercase tracking-widest mb-1">Full Name</p>
                                {isEditing ? (
                                    <div className="flex gap-3 mt-2">
                                        <input 
                                            value={newName} 
                                            onChange={(e) => setNewName(e.target.value)} 
                                            className="grow bg-transparent border-none outline-none font-bold text-xl text-gray-700 focus:ring-0"
                                            autoFocus
                                        />
                                        <button onClick={handleUpdate} className="bg-orange-500 text-white p-2 rounded-xl shadow-md hover:bg-orange-600">
                                            <Check size={20} />
                                        </button>
                                    </div>
                                ) : (
                                    <p className="text-xl font-bold text-gray-700">{userData.username}</p>
                                )}
                            </div>
                        </div>

                        {/* EMAIL ROW */}
                        <div className="flex items-start gap-6">
                            <div className="p-4 bg-gray-50 rounded-2xl text-gray-400">
                                <Mail size={26} />
                            </div>
                            <div className="flex-1 border-b border-gray-100 pb-4">
                                <p className="text-xs font-black text-gray-300 uppercase tracking-widest mb-1">Email Address</p>
                                <p className="text-xl font-bold text-gray-500">{userData.email}</p>
                            </div>
                        </div>

                        {/* SECURITY SECTION */}
                        <div className="mt-6">
                            {!showPassField ? (
                                <button 
                                    onClick={() => setShowPassField(true)}
                                    className="flex items-center gap-3 text-orange-600 font-black text-sm hover:gap-4 transition-all"
                                >
                                    <Lock size={18} /> CHANGE PASSWORD <span className="text-lg">→</span>
                                </button>
                            ) : (
                                <div className="bg-gray-50 p-6 rounded-4xl animate-in fade-in zoom-in duration-300">
                                    <div className="flex justify-between items-center mb-4">
                                        <p className="text-xs font-black text-gray-400 uppercase tracking-widest">New Password</p>
                                        <X size={18} className="cursor-pointer text-gray-300 hover:text-red-500" onClick={() => setShowPassField(false)} />
                                    </div>
                                    <div className="flex gap-3">
                                        <input 
                                            type="password" 
                                            value={newPassword}
                                            onChange={(e) => setNewPassword(e.target.value)}
                                            placeholder="••••••••"
                                            className="grow bg-white px-5 py-3 rounded-xl border border-gray-200 outline-none focus:border-orange-500 transition-all font-mono"
                                        />
                                        <button 
                                            onClick={handlePasswordChange}
                                            className="bg-black text-white px-6 py-3 rounded-xl font-bold hover:bg-gray-800 transition-all"
                                        >
                                            Save
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserProfile;