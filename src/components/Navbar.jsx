import { ShoppingCart, UserRound, Menu, X, LayoutDashboard, Search, Package } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { jwtDecode } from "jwt-decode";

const Navbar = ({ setSearchQuery }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [userRole, setUserRole] = useState(null);
    const [isScrolled, setIsScrolled] = useState(false);
    const token = localStorage.getItem('token');
    const location = useLocation();

    useEffect(() => {
        // Scroll effect for transparency
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        
        if (token) {
            try {
                const decoded = jwtDecode(token);
                setUserRole(decoded.role || decoded.authorities);
            } catch (error) {
                setUserRole(null);
            }
        }
        return () => window.removeEventListener('scroll', handleScroll);
    }, [token]);

    const handleLogout = () => {
        localStorage.clear();
        window.location.href = '/';
    };

    const isAdmin = userRole === 'ADMIN';
    const isHomePage = location.pathname === '/';

    return (
        <nav className={`fixed top-0 left-0 w-full z-100 transition-all duration-300 ${
            isScrolled || !isHomePage ? 'bg-gray-950/90 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-6'
        }`}>
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center'>
                
                {/* Logo */}
                <Link to="/" className='flex flex-col'>
                    <h1 className='text-white font-black text-2xl md:text-3xl tracking-tighter'>
                        FOOD<span className='text-amber-500'>ZONE</span>
                    </h1>
                    {isAdmin && <span className='text-[10px] bg-amber-500 text-black px-2 py-0.5 rounded-full font-bold self-start -mt-1.25'>ADMIN PANEL</span>}
                </Link>

                {/* Search Bar - Only for Users on Home Page */}
                {!isAdmin && isHomePage && (
                    <div className='hidden md:flex flex-1 justify-center px-10'>
                        <div className='relative w-full max-w-md'>
                            <Search className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400' size={18} />
                            <input
                                type="text"
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder='Search restaurants, food items and more...'
                                className='w-full bg-white/10 border border-white/20 text-white rounded-full pl-12 pr-6 py-2.5 outline-none focus:ring-1 focus:ring-amber-500 focus:bg-white/20 transition-all placeholder:text-gray-400'
                            />
                        </div>
                    </div>
                )}

                {/* Desktop Menu */}
                <div className='hidden md:flex items-center gap-8'>
                    {token ? (
                        <div className='flex items-center gap-6 font-bold'>
                            {isAdmin ? (
                                <Link to="/admin/dashboard" className='flex items-center gap-2 text-white hover:text-amber-500 transition-all'>
                                    <LayoutDashboard size={20} /> Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link to="/my-orders" className='flex items-center gap-2 text-white hover:text-amber-500 transition-all'>
                                        <Package size={24} />
                                    </Link>
                                    <Link to="/my-profile" className='text-white hover:text-amber-500'><UserRound size={24}/></Link>
                                    <Link to="/cart" className='text-white hover:text-amber-500 relative'>
                                        <ShoppingCart size={24}/>
                                    </Link>
                                </>
                            )}
                            <button onClick={handleLogout} className='bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-full text-sm transition-all active:scale-95'>
                                Logout
                            </button>
                        </div>
                    ) : (
                        <Link to='/user/auth/login' className='bg-amber-500 hover:bg-amber-600 text-black px-8 py-2.5 rounded-full font-bold transition-all shadow-lg shadow-amber-500/20'>
                            Login
                        </Link>
                    )}
                </div>

                {/* Mobile Toggle */}
                <button className='md:hidden text-white' onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
                </button>
            </div>

            {/* Mobile Sidebar */}
            {isMenuOpen && (
                <div className='md:hidden bg-gray-950/95 backdrop-blur-lg border-t border-white/10'>
                    <div className='px-4 py-4 space-y-3'>
                        {token ? (
                            <>
                                {!isAdmin && (
                                    <Link onClick={() => setIsMenuOpen(false)} to='/my-orders' className='flex items-center gap-2 text-white hover:text-amber-500 transition-all'>
                                        <Package size={20} /> My Orders
                                    </Link>
                                )}
                                {!isAdmin && (
                                    <Link onClick={() => setIsMenuOpen(false)} to='/cart' className='flex items-center gap-2 text-white hover:text-amber-500 transition-all'>
                                        <ShoppingCart size={20} /> Cart
                                    </Link>
                                )}
                                <Link onClick={() => setIsMenuOpen(false)} to={isAdmin ? '/admin/dashboard' : '/my-profile'} className='flex items-center gap-2 text-white hover:text-amber-500 transition-all'>
                                    <UserRound size={20} /> {isAdmin ? 'Dashboard' : 'Profile'}
                                </Link>
                                <button onClick={handleLogout} className='w-full text-left text-white bg-red-600 hover:bg-red-700 px-4 py-3 rounded-2xl font-bold'>
                                    Logout
                                </button>
                            </>
                        ) : (
                            <Link onClick={() => setIsMenuOpen(false)} to='/user/auth/login' className='block bg-amber-500 hover:bg-amber-600 text-black px-4 py-3 rounded-2xl font-bold'>
                                Login
                            </Link>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;