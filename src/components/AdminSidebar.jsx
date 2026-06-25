import React from 'react';
import { LayoutDashboard, Utensils, ClipboardList } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const AdminSidebar = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const links = [
        { path: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { path: '/admin/my-restaurants', label: 'My Restaurants', icon: Utensils },
        { path: '/admin/orders', label: 'All Orders', icon: ClipboardList },
    ];

    return (
        <aside className="hidden md:flex w-64 bg-black text-white flex-col gap-8 fixed left-0 top-0 h-screen z-40 pt-28 p-6 shadow-2xl">
            <h1 className="text-2xl font-black text-green-500 tracking-tighter px-2">ADMIN PANEL</h1>
            <nav className="flex flex-col gap-3">
                {links.map(({ path, label, icon: Icon }) => {
                    const active = location.pathname === path;
                    return (
                        <div
                            key={path}
                            onClick={() => navigate(path)}
                            className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${
                                active ? 'bg-green-600 text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'
                            }`}
                        >
                            <Icon size={20} />
                            <span className={active ? 'font-bold' : ''}>{label}</span>
                        </div>
                    );
                })}
            </nav>
        </aside>
    );
};

export default AdminSidebar;
