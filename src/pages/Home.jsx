import React, { useEffect, useRef } from 'react'
import Section1 from '../components/Section1'
import Section2 from '../components/Section2'
import Section3 from '../components/Section3'
import Footer from '../components/Footer'

const Home = ({ searchQuery, setSearchQuery }) => { // Props se data liya
  const restaurantSectionRef = useRef(null);

  useEffect(() => {
    if (searchQuery && searchQuery.length > 0) {
      restaurantSectionRef.current?.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      });
    }
  }, [searchQuery]);

  return (
    <div>
        {/* Section1 ko setSearchQuery pass kiya taaki wahan ka search bar bhi chale */}
        <Section1 setSearchQuery={setSearchQuery} />    
        <div ref={restaurantSectionRef}>
            <Section2 searchQuery={searchQuery} />
        </div>
        <Section3 searchQuery={searchQuery} />
        <Footer />
    </div>
  )
}

export default Home;