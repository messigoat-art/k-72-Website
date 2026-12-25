import React from 'react'
import Video from './video'

const HomeHeroText = () => {
  return (
    <div className='relative pt-5 text-center uppercase flex justify-center items-center flex-col'>
    <div className=' text-[9.5vw] leading-[8vw] mb-3'>L'étincelle</div>
    <div className='flex items-center justify-center text-[9.5vw] leading-[8vw]'>
        que
        <div className='relative mx-[1vw] h-[7vw] w-[16vw] -mt-3 overflow-hidden rounded-full'>
            <Video />
        </div>
        génère
    </div>
      <div className='flex items-center justify-center text-[9.5vw] leading-[8vw] mt-2'>la créativité</div>
    </div>
  )
}

export default HomeHeroText

