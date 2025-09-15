import React from 'react'
import HeroSection from '../components/HeroSection'
import InfiniteCarousel from '../components/InfiniteCarousel' 
import FeatureProducts from '../components/FeatureProducts'  
import { ToastContainer, toast } from 'react-toastify';
import HandmadeCrochet from '../components/HandmadeCrochet'
import FAQ from '../components/FAQ' 

const Home = () => {
  return (
     <>
      <ToastContainer />
      <HeroSection />
      <InfiniteCarousel /> 
      <FeatureProducts /> 
      <FAQ />
      <HandmadeCrochet /> 
     </>
  )
}

export default Home