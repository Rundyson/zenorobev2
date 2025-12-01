import React from 'react'
import BannerSlider from './BannerSlider'
import NewArrival from './NewArrival'
import WinterCollection from './WinterCollection'
import Header from '@/partials/Header'
import Footer from '@/partials/Footer'


const Home = () => {
  return (
    <>
      <Header />
      <BannerSlider />
      <NewArrival />
      <WinterCollection />
      <Footer />
    </>
  )
}

export default Home
