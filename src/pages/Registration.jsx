import axios from 'axios';
import { ArrowLeft } from 'lucide-react'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Registration = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        role: 'CUSTOMER' // Default role
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:8080/user/auth/register', formData);
            alert("Registration Successful! Please Login.");
            navigate('/user/auth/login');
        } catch (error) {
            console.error("Registration error:", error);
            alert("Registration Failed: " + (error.response?.data || "Error occurred"));
        }
    }

    return (
        // p-50 ko hata kar responsive padding p-4 (mobile) aur md:p-10 (desktop) kiya
        <div className='min-h-screen w-full flex items-center justify-center p-4 md:p-10 bg-[url(./assets/Background.jpg)] bg-cover bg-center relative'>
            
            {/* Dark Overlay for readability */}
            <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"></div>

            {/* w-full mobile ke liye, md:w-[450px] desktop ke liye */}
            <form 
                onSubmit={handleSubmit} 
                className='relative z-10 w-full max-w-112.5 bg-black/90 backdrop-blur-sm rounded-3xl p-6 md:p-10 flex flex-col justify-center items-center shadow-2xl border border-white/10'
            >
                <h1 className='text-2xl md:text-3xl font-bold text-white pb-6'>Create Account</h1>

                {/* Container width responsive kiya: 90% mobile pe, 80% desktop pe */}
                <div className='flex gap-5 flex-col w-full sm:w-[85%]'>
                    <input 
                        name="username" 
                        onChange={handleChange} 
                        value={formData.username} 
                        type="text" 
                        placeholder='Enter your name' 
                        className='border-2 border-white text-white rounded-full w-full px-6 py-2.5 font-semibold text-center bg-transparent outline-none focus:border-green-500 transition-all' 
                        required 
                    />
                    <input 
                        name="email" 
                        onChange={handleChange} 
                        value={formData.email} 
                        type="email" 
                        placeholder='Enter valid email' 
                        className='border-2 border-white text-white rounded-full w-full px-6 py-2.5 font-semibold text-center bg-transparent outline-none focus:border-green-500 transition-all' 
                        required 
                    />
                    <input 
                        name="password" 
                        onChange={handleChange} 
                        value={formData.password} 
                        type="password" 
                        placeholder='Choose strong password' 
                        className='border-2 border-white text-white rounded-full w-full px-6 py-2.5 font-semibold text-center bg-transparent outline-none focus:border-green-500 transition-all' 
                        required 
                    />

                    <div className="py-2 text-center">
                        <h1 className='text-white font-medium mb-3'>Choose any one role:</h1>
                        
                        {/* Mobile pe stack (flex-col) aur desktop pe side-by-side (flex-row) */}
                        <div className='text-white flex flex-col sm:flex-row gap-4 justify-center items-center text-sm'>
                            <div className='flex gap-3 items-center bg-white/10 px-4 py-2 rounded-full cursor-pointer hover:bg-white/20 transition-all'>
                                <label htmlFor="owner" className="cursor-pointer">Owner</label>
                                <input 
                                    type="radio" 
                                    id="owner"
                                    name="role" 
                                    value="ADMIN" 
                                    onChange={handleChange} 
                                    checked={formData.role === "ADMIN"} 
                                    className="cursor-pointer accent-green-500"
                                />
                            </div>

                            <div className='flex gap-3 items-center bg-white/10 px-4 py-2 rounded-full cursor-pointer hover:bg-white/20 transition-all'>
                                <label htmlFor="customer" className="cursor-pointer">Customer</label>
                                <input 
                                    type="radio" 
                                    id="customer"
                                    name="role" 
                                    value="CUSTOMER" 
                                    onChange={handleChange} 
                                    checked={formData.role === "CUSTOMER"} 
                                    className="cursor-pointer accent-green-500"
                                />
                            </div>
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        className='bg-green-600 text-white rounded-full cursor-pointer px-4 py-2.5 font-bold text-lg hover:bg-green-700 active:scale-95 transition-all mt-2'
                    >
                        Register
                    </button>
                </div>

                <div className='flex flex-row justify-center items-center gap-2 text-white mt-6'>
                    <Link to='/user/auth/login' className='text-blue-400 font-semibold cursor-pointer hover:text-blue-300 transition-colors'>
                        Back to login
                    </Link>
                </div>
            </form>
        </div>
    )
}

export default Registration