import React from 'react';
import PromoSlider from './components/PromoSlider';
import './index.css';
import SearchBar from './components/SearchBar';
import Navbar from './components/Navbar';
import Slideshow from './components/Slideshow';
import MenuIcons from './components/MenuIcons';
import LatestModels from './components/LatestModels';
import VideoBanner from './components/VideoBanner';
import BestPhonesSection from './components/BestPhonesSection';
import Footer from './components/Footer';



const App = () => {
  return (
    <div>
      <PromoSlider />
      <SearchBar />
      <Navbar />
      <Slideshow />
      <MenuIcons />
      <LatestModels />
      <VideoBanner />
      <BestPhonesSection />
      <Footer />
      {/* More components to be added later */}
    </div>
  );
};

export default App;
