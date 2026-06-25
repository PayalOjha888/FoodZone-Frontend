import React from 'react';

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-24 px-5 md:px-20">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-8 md:p-14">
        <h1 className="text-4xl font-black text-gray-900 mb-6">About FoodZone</h1>

        <p className="text-gray-700 leading-8 mb-4">
          FoodZone is your one‑stop destination for discovering and ordering delicious meals from a wide variety of restaurants. Built with innovation and simplicity in mind, FoodZone connects food lovers with their favorite eateries through a seamless digital experience.
        </p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
          <li><strong>For Customers:</strong> Explore menus, add items to your cart, and place orders with ease.</li>
          <li><strong>For Restaurants &amp; Admins:</strong> Manage food items, track orders, and monitor revenue through a powerful dashboard.</li>
          <li><strong>Our Vision:</strong> To revolutionize online food ordering by offering convenience, transparency, and reliability.</li>
          <li><strong>Our Promise:</strong> Every order is handled with care, and every customer is valued.</li>
        </ul>

        <p className="text-gray-700 leading-8">
          FoodZone is more than just a platform — it’s a community where great food meets great technology.
        </p>
      </div>
    </div>
  );
};

export default AboutUs;
