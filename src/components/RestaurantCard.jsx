import React from 'react';
import { MapPin, Phone, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const RestaurantCard = ({ res }) => {
    const navigate = useNavigate();

    const getResImageUrl = () => {
        const url = res?.imageUrl;
        if (!url) return null;
        if (typeof url === 'string' && url.startsWith('/')) return `http://localhost:8080${url}`;
        if (typeof url === 'string' && (url.includes('localhost:8080') || url.startsWith('http://localhost') || url.startsWith('https://localhost'))) return url;
        return null; // ignore external static test URLs
    };

    return (
        <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 group">
            <div className="h-52 overflow-hidden relative">
                {getResImageUrl() ? (
                    <img
                        src={getResImageUrl()}
                        alt={res.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                ) : (
                    <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                        <span className="text-gray-400 font-semibold">No image</span>
                    </div>
                )}

                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white px-4 py-1 rounded-full text-xs font-bold uppercase">
                    {res.category || 'Cuisine'}
                </div>
            </div>

            <div className="p-7">
                <h4 className="text-xl font-black text-gray-800 leading-tight mb-2">{res.name}</h4>

                <div className="space-y-2 mb-6">
                    <div className="flex items-center gap-2 text-gray-500 text-sm">
                        <MapPin size={16} className="text-green-600" />
                        <span className="line-clamp-1">{res.address}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500 text-sm">
                        <Phone size={16} className="text-blue-600" />
                        <span>{res.contact}</span>
                    </div>
                    {res.timings && (
                        <div className="flex items-center gap-2 text-gray-500 text-sm">
                            <Clock size={16} className="text-orange-600" />
                            <span>{res.timings}</span>
                        </div>
                    )}
                </div>

                <button
                    onClick={() => navigate(`/admin/restaurant/${res.id}/menu`)}
                    className="w-full py-3 bg-gray-50 hover:bg-black hover:text-white text-gray-800 font-bold rounded-xl transition-colors border border-gray-100 flex items-center justify-center gap-2 group-hover:border-transparent"
                >
                    Manage Menu
                </button>
            </div>
        </div>
    );
};

export default RestaurantCard;
