import React, { useState, useEffect } from 'react'
import MenuCard from './MenuCard'
import axios from 'axios'

// ... imports same rahenge

const Section3 = ({ searchQuery = "" }) => {
  const [foodItems, setFoodItems] = useState([]);
  const [visible, setVisible] = useState(6);

  useEffect(() => {
    axios.get('http://localhost:8080/api/public/menu/all')
      .then(res => setFoodItems(res.data))
      .catch(err => console.log(err));
  }, []);

  const filteredFood = foodItems.filter(item => 
    item.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  return (
    <div className='min-h-screen w-full bg-amber-600 pb-20'>
        <h1 className='text-3xl font-bold text-white text-center mb-20 underline decoration-white underline-offset-8 pt-10'>
            Our best food items
        </h1>
        <div className='flex flex-wrap gap-6 lg:gap-8 px-6 lg:px-14 justify-center'>
          {filteredFood.length > 0 ? (
            filteredFood.slice(0, visible).map((food, index) => (
              <MenuCard key={index} data={food} />
            ))
          ) : (
            <p className='text-white opacity-80 italic'>No dishes found...</p>
          )}
        </div>

        {visible < filteredFood.length && (
          <div className='flex justify-center mt-10'>
            <button 
              onClick={() => setVisible(visible + 6)}
              className='px-8 py-2 bg-white text-amber-600 font-bold rounded-full hover:bg-gray-100 transition shadow-md active:scale-95 cursor-pointer'
            >
              Load More Dishes
            </button>
          </div>
        )}
    </div>
  )
}

export default Section3;