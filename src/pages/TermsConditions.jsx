import React from 'react';

const TermsConditions = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-24 px-5 md:px-20">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-8 md:p-14">
        <h1 className="text-4xl font-black text-gray-900 mb-6">Terms & Conditions</h1>

        <p className="text-gray-700 leading-8 mb-4">By using FoodZone, you agree to the following terms:</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
          <li><strong>User Accounts:</strong> You are responsible for maintaining the confidentiality of your login credentials.</li>
          <li><strong>Orders &amp; Payments:</strong> All orders placed are subject to restaurant availability and confirmation. Payments must be completed securely through our platform.</li>
          <li><strong>Restaurant Management:</strong> Admins can add, edit, or remove food items and are responsible for the accuracy of menu details.</li>
          <li><strong>Order Status:</strong> Restaurants reserve the right to accept, reject, or mark orders as delivered.</li>
          <li><strong>Copyright &amp; Legal Rights:</strong> All content, logos, and technology used on FoodZone are protected under applicable copyright and intellectual property laws. Unauthorized use is strictly prohibited.</li>
          <li><strong>Limitation of Liability:</strong> FoodZone acts as a facilitator between customers and restaurants. We are not liable for food quality, delivery delays, or disputes beyond our control.</li>
          <li><strong>Support &amp; Disputes:</strong> For queries or disputes, contact our toll‑free support line <a href="tel:+911800970870" className="text-amber-500">1800 970 870</a>.</li>
        </ul>

        <p className="text-gray-700 leading-8">By continuing to use FoodZone, you acknowledge and accept these terms.</p>
      </div>
    </div>
  );
};

export default TermsConditions;
