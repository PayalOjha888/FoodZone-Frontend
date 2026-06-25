import React from 'react'
import Navbar from './Navbar'

const Section1 = ({ setSearchQuery }) => {
  return (
    // min-h-screen ensure karta hai ki content cut na ho
    // bg-center aur bg-cover se aapki Background.jpg har screen par sahi se fit hogi
    <div className='min-h-[60vh] md:min-h-screen shadow-black w-full bg-[url(./assets/Background.jpg)] bg-cover bg-center bg-no-repeat'>
        
        {/* Navbar component */}
        {/* <Navbar setSearchQuery={setSearchQuery} /> */}
        
        {/* Agar aapko andar koi aur content nahi chahiye, 
            toh ye div khali rahega. 
            Lekin padding di hai taaki Navbar ko saans lene ki jagah mile */}
        <div className='w-full px-6 md:px-20'>
            {/* Empty space for the background image to shine */}
        </div>
    </div>
  )
}

export default Section1