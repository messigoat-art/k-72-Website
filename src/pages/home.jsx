import React from 'react'
import Video from '../components/home/video'
import HomeHeroText from '../components/home/HomeHeroText'
import HomeBottomText from '../components/home/HomeBottomText'
import Navbar from '../components/navigation/navbar'
const Home = () => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <Video background />
      <div className='relative z-10 flex min-h-screen w-full flex-col justify-between'>
        <Navbar />
        <HomeHeroText />
        <HomeBottomText />
      </div>
    </div>
  )
}

export default Home
