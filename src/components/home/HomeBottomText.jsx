import React from 'react'
import {Link} from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className='flex items-center justify-center gap-2'>
       <Link className='text-[6.5vw] leading-[6vw] hover:border-green-400
        hover:text-green-400 uppercase border-5 border-white rounded-full px-10 pt-1' to='/projects' >Projects</Link>
       <Link className='text-[6.5vw] leading-[6vw] hover:border-green-400
        hover:text-green-400 uppercase border-5 border-white rounded-full px-10 pt-1' to='/agence' >Agence</Link>
    </div>
  )
}

export default HomeBottomText
