import React from 'react';

const HelpSupport = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-24 px-5 md:px-20">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-8 md:p-14">
        <h1 className="text-4xl font-black text-gray-900 mb-6">Help & Support</h1>

        <p className="text-gray-700 leading-8 mb-4">
          We’re here to make your FoodZone experience smooth and enjoyable.
        </p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
          <li><strong>Customer Support:</strong> Facing issues with your order, payments, or account? Reach out to us anytime.</li>
          <li><strong>Restaurant Support:</strong> Need help managing your menu or dashboard? Our team is ready to assist.</li>
          <li><strong>Order Tracking:</strong> Stay updated on the status of your order — accepted, delivered, or rejected.</li>
          <li><strong>Contact Us:</strong> Call our toll‑free number <a href="tel:+911800970870" className="text-amber-500">1800 970 870</a> for immediate assistance.</li>
        </ul>

        <p className="text-gray-700 leading-8">
          We believe in quick resolutions and friendly service. Your satisfaction is our priority.
        </p>
      </div>
    </div>
  );
};

export default HelpSupport;
