import { Heart, IndianRupee } from 'lucide-react'
import React from 'react'
import axios from 'axios'

const MenuCard = (props) => {

    const handleAddToCart = async () => {
        try {
            // localStorage se token nikal rahe hain (assuming tumne 'token' naam se save kiya hai)
            const token = localStorage.getItem('token'); 
            console.log("My Token is:", token);
            
            if (!token) {
                alert("Please login first!");
                return;
            }

            const response = await axios.post(
                `http://localhost:8080/api/cart/add/${props.data.id}/1`, 
                {}, // Empty body kyunki data path variables mein ja raha hai
                {
                    headers: {
                        Authorization: `Bearer ${token}` // Spring Security ke liye
                    }
                }
            );

            if (response.status === 200) {
                alert(`${props.data.name} added to cart!`);
                console.log("Updated Cart:", response.data);
            }
        } catch (err) {
            console.error("Cart Error:", err);
            alert("Failed to add item to cart. Check console.");
        }
    }

    const getImageUrl = () => {
        const url = props.data.imageUrl;
        // Only use images uploaded/served by our backend (paths starting with '/').
        // Ignore external/static testing URLs so only admin-provided images show.
        if (!url) return null;
        if (typeof url === 'string' && url.startsWith('/')) {
            return `http://localhost:8080${url}`;
        }
        return null;
    };

    return (
        <div className='bg-white rounded-2xl flex flex-col w-full sm:w-[45%] lg:w-[18%] shadow-lg overflow-hidden transition-transform hover:scale-[1.02]'>
            <div className='h-48 lg:h-56 p-3 relative'>
                {getImageUrl() ? (
                    <img src={getImageUrl()}
                        alt={props.data.name}
                        className='object-cover h-full w-full rounded-2xl'
                        onError={(e) => { e.target.onerror = null; e.target.style.display = 'none'; }}
                    />
                ) : (
                    <div className='h-full w-full rounded-2xl bg-gray-100 flex items-center justify-center text-gray-400 font-bold'>
                        No image
                    </div>
                )}
                <div className='absolute top-5 right-5 bg-white/80 p-1.5 rounded-full'>
                    <Heart size={18} className='text-red-500' strokeWidth={2} />
                </div>
            </div>

            <div className='flex flex-col grow p-4 pt-0 justify-between items-start'>
                <div className='w-full'>
                    <h1 className='text-lg font-bold leading-tight line-clamp-1'>{props.data.name}</h1>
                    {props.data.category && (
                        <span className='text-xs font-semibold text-orange-600 uppercase'>{props.data.category}</span>
                    )}
                    <div className='flex items-center mt-1 text-gray-700 font-bold'>
                        <IndianRupee size={14} strokeWidth={3} />
                        <span>{props.data.price}</span>
                    </div>
                </div>

                {/* Add to Cart Button */}
                <button 
                    onClick={handleAddToCart}
                    className='rounded-full bg-orange-500 px-5 py-2 mt-4 font-semibold text-white active:scale-95 hover:bg-orange-600 transition-colors w-fit'>
                    Add to Cart
                </button>
            </div>
        </div>
    )
}

export default MenuCard