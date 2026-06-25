import axios from 'axios';
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { LogIn, ArrowRight } from 'lucide-react'
import { jwtDecode } from "jwt-decode"; // 1. Import jwt-decode

const UserLogin = () => {
    const navigate = useNavigate();
    const [credentials, setCredentials] = useState({
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:8080/user/auth/login', credentials);
            let token = response.data;

            if (token && token !== "") {
                localStorage.setItem('token', token);

                // 2. Token ko decode karke role check karein
                const decoded = jwtDecode(token);
                console.log("User is : ", decoded);
                
                const role = decoded.role;

                alert("Login Successful!");

                // 3. Role ke basis par redirection
                if (role === 'ROLE_ADMIN') {
                    navigate('/admin/dashboard');
                } else {
                    navigate('/');
                }

                // window.location.reload() ki jagah Navbar automatic update hoga 
                // agar aapne App.jsx mein Navbar rakha hai.
            } else {
                alert("Backend se token nahi mila!");
            }

        } catch (error) {
            console.error("Login Error:", error);
            alert("Login failed! Please check your credentials.");
        }
    };

    return (
        <div className='min-h-screen w-full flex items-center justify-center p-4 md:p-10 bg-[url(./assets/Background.jpg)] bg-cover bg-center relative'>
            <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
            <form
                onSubmit={ handleLogin }
                className='relative z-10 w-full max-w-112.5 bg-black/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 flex flex-col justify-center items-center shadow-2xl border border-white/10'
            >
                <div className="bg-green-600 p-4 rounded-full mb-6 shadow-lg shadow-green-900/20">
                    <LogIn className="text-white" size={ 32 } />
                </div>

                <h1 className='text-3xl font-black text-white pb-2'>Welcome Back</h1>
                <p className='text-gray-400 pb-8 text-center'>Login to manage your orders & profile</p>

                <div className='flex gap-5 flex-col w-full'>
                    <input
                        name="email"
                        onChange={ handleChange }
                        value={ credentials.email }
                        type="email"
                        placeholder='Registered email'
                        className='border-2 border-white/30 focus:border-green-500 text-white rounded-full w-full px-6 py-3 font-semibold text-center bg-transparent outline-none transition-all placeholder:text-gray-500'
                        required
                    />
                    <input
                        name="password"
                        onChange={ handleChange }
                        value={ credentials.password }
                        type="password"
                        placeholder='Password'
                        className='border-2 border-white/30 focus:border-green-500 text-white rounded-full w-full px-6 py-3 font-semibold text-center bg-transparent outline-none transition-all placeholder:text-gray-500'
                        required
                    />
                    <button
                        type="submit"
                        className='bg-green-600 text-white rounded-full cursor-pointer px-4 py-3 font-bold text-lg hover:bg-green-700 active:scale-95 transition-all mt-2 shadow-lg flex items-center justify-center gap-2'
                    >
                        Login <ArrowRight size={ 20 } />
                    </button>
                </div>

                <div className='mt-8 flex flex-col items-center gap-2'>
                    <p className='text-gray-400 font-medium'>Don't have an account?</p>
                    <Link to='/user/auth/register' className='text-green-500 font-bold hover:text-green-400'>
                        Create an Account
                    </Link>
                </div>
            </form>
        </div>
    )
}

export default UserLogin;