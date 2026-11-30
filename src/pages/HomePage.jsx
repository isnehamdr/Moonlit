import React from 'react'
import BrandCollections from '../components/BrandCollection'
// import LoyaltyOffer from '../components/LoyaltyOffer'
import MoonlitCircleTiers from '../components/MoonlitCircleTiers'
import KeyFacts from '../components/KeyFacts'
import DiscoverMoonlit from '../components/DiscoverMoonlit'
import WhyMoonlit from '../components/WhyMoonlit'
import Hero from '../components/Hero'
import About from '../components/About'
import WorkWithUs from '../components/WorkWithUs'
import SanctuaryGallery from '../components/SanctuaryGallery'
import Destinations from '../components/Destinations'
import DevelopWithUs from '../components/DevelopWithUs'
import OurMethod from '../components/OurMethod'
import Leadership from '../components/Leadership'
import Sustainability from '../components/Sustainability'
import Insights from '../components/Insights'
import Career from '../components/Career'

const HomePage = () => {
  return (
  <>
  <Hero/>
  
  <About/>
    <WorkWithUs/>
      <BrandCollections/>
    {/* <LoyaltyOffer/> */}
      <SanctuaryGallery/>
       <Destinations/>
       <DevelopWithUs/>
    <MoonlitCircleTiers/>
      <KeyFacts/>
    
    
     
      
      <DiscoverMoonlit/>
      
      <WhyMoonlit/>
      <OurMethod/>
      <Leadership/>
      <Sustainability/>
      <Insights/>
      <Career/>

  </>
  )
}

export default HomePage