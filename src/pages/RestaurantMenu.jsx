import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import MenuCard from '../components/MenuCard';

const RestaurantMenu = () => {
    const { id } = useParams(); // URL se restaurant ID nikalne ke liye
    const [menu, setMenu] = useState([]);
    const [restaurant, setRestaurant] = useState(null); // Restaurant details store karne ke liye
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // 1. Restaurant ka data fetch karein (sirf naam ke liye)
        axios.get(`http://localhost:8080/api/public/restaurants/${id}`)
            .then(res => {
                setRestaurant(res.data);
            })
            .catch(err => console.log("Restaurant Fetch Error:", err));

        // 2. Is specific restaurant ka menu mangwayein
        axios.get(`http://localhost:8080/api/public/menu/restaurant/${id}`)
            .then(res => {
                setMenu(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.log("Menu Fetch Error:", err);
                setLoading(false);
            });
    }, [id]);

    return (
        <div className='min-h-screen w-full bg-amber-600 p-10'>
            {/* Navigation back to Home */}
            <Link to="/" className='text-white underline font-bold hover:text-gray-200 transition-colors'>
                ← Back to Home
            </Link>

            {/* Dynamic Heading: Restaurant ka naam show hoga */}
            <h1 className='text-4xl font-bold text-white text-center mt-5 mb-10'>
                {restaurant ? `Welcome to ${restaurant.name}` : "Loading Menu..."}
            </h1>

            <div className='flex flex-wrap gap-8 justify-center'>
                {menu.length > 0 ? (
                    menu.map((item, index) => (
                        <MenuCard key={index} data={item} />
                    ))
                ) : (
                    !loading && (
                        <p className='text-white text-xl mt-10 italic'>
                            Is restaurant ka menu abhi update nahi hua hai!
                        </p>
                    )
                )}
            </div>
        </div>
    );
};

export default RestaurantMenu;