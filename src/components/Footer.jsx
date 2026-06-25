import { Instagram, Linkedin, Phone, Youtube } from "lucide-react"
import React from "react"
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    // Fixed height (h-96) hatakar py-10 ya py-16 use karein taaki content ke hisaab se height badhe
    // p-45 ko hata kar responsive padding di hai (px-6 mobile ke liye, md:px-20 laptop ke liye)
    <div className='w-full bg-black text-white py-12 px-6 md:px-20'>
      
      {/* Main Container: Mobile pe column, Laptop pe row */}
      <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-12 md:gap-8">
        
        {/* LOGO SECTION */}
        <div className="flex flex-col items-center md:items-start gap-4">
          <img 
            src="https://png.pngtree.com/png-vector/20220705/ourmid/pngtree-food-logo-png-image_5687686.png"
            className="h-20 w-20 md:h-24 md:w-24 object-contain" 
            alt="FoodZone Logo"
          />
          <p className="font-semibold text-gray-400">Copyright @ FoodZone 2024</p>
        </div>

        {/* LINKS WRAPPER: Mobile pe center align, Laptop pe start align */}
        <div className="flex flex-col sm:flex-row flex-wrap justify-center md:justify-end gap-10 md:gap-20 w-full md:w-auto">
          
          {/* Social Links */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <h1 className="text-lg font-bold">Social Links</h1>
            <div className="flex flex-row gap-4 items-center text-gray-400">
              <a href="https://www.instagram.com/payalojha_0504/" target="_blank" rel="noreferrer" className="hover:text-amber-500 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="https://www.linkedin.com/in/payal-ojha/" target="_blank" rel="noreferrer" className="hover:text-amber-500 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="https://www.youtube.com/@PayalOjha-j3y" target="_blank" rel="noreferrer" className="hover:text-amber-500 transition-colors">
                <Youtube size={22} />
              </a>
            </div>
          </div>

          {/* Contact Us */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <h1 className="text-lg font-bold">Contact Us</h1>
            <div className="flex flex-row gap-2 items-center text-gray-400">
              <Phone size={18} /> 
              <p className="hover:text-white cursor-pointer">+91 1800 970 870</p>
            </div>
          </div>

          {/* Company */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <h1 className="text-lg font-bold">Company</h1>
            <div className="flex flex-col gap-2 items-center md:items-start text-gray-400 text-sm">
              <Link to="/about-us" className="hover:text-white cursor-pointer transition-colors">About Us</Link>
              <Link to="/help-support" className="hover:text-white cursor-pointer transition-colors">Help & Support</Link>
              <Link to="/terms-and-conditions" className="hover:text-white cursor-pointer transition-colors">Terms & Conditions</Link>
            </div>
          </div>

        </div>
      </div>

      {/* Optional: Bottom Thin Line */}
      <div className="border-t border-gray-800 mt-10 pt-6 text-center text-xs text-gray-500">
        Made with ❤️ for Foodies
      </div>
    </div>
  )
}

export default Footer