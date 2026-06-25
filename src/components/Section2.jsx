import React, { useState, useEffect } from 'react'
import Card from './Card'
import axios from 'axios' // Data fetch karne ke liye

const Section2 = ({ searchQuery = "" }) => { // Default value empty string rakhi
  const [restaurants, setRestaurants] = useState([]);
  const [visible, setVisible] = useState(10);

  useEffect(() => {
    axios.get('http://localhost:8080/api/public/restaurants/all') 
      .then(res => setRestaurants(res.data))
      .catch(err => console.log(err));
  }, []);

  const showMoreItems = () => {
    setVisible((prevValue) => prevValue + 10);
  };

  // Filter logic (Added safety check for address)
  const filteredRestaurants = restaurants.filter(res => 
    (res.name?.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (res.address?.toLowerCase().includes(searchQuery.toLowerCase()))
  );

 return (
    <div className='min-h-screen w-full bg-amber-600 pb-16'> 
      <div className='flex flex-col text-center'>
        <h1 className='text-3xl font-bold text-white mt-20 mb-12 underline decoration-white underline-offset-8'>
            Discover best restaurants
        </h1>

        <div className='flex flex-wrap gap-6 mt-10 lg:gap-8 px-6 lg:px-14 justify-center'> 
          {filteredRestaurants.length > 0 ? (
            filteredRestaurants.slice(0, visible).map((item, index) => (
              <Card key={index} data={item} /> 
            ))
          ) : (
            <div className='flex flex-col items-center gap-4 py-10'>
               <p className='text-white font-semibold text-xl'>No restaurants found matching "{searchQuery}"</p>
            </div>
          )}
        </div>

        {visible < filteredRestaurants.length && (
          <div className='flex justify-center mt-12'>
            <button 
              onClick={showMoreItems}
              className='px-8 py-2.5 bg-white text-amber-600 font-bold rounded-full hover:bg-gray-100 transition shadow-md active:scale-95 cursor-pointer'
            >
              Show More Restaurants
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Section2;