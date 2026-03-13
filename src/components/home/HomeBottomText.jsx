import React from 'react'
import { Link } from 'react-router-dom'
const HomeBottomText = () => {
  return (
    <div className='font-[font1] flex items-center justify-center gap-2'>
      <Link to={"/projects"} className='hover:border-[#D3FD50] hover:text-[#D3FD50] text-[6vw] leading-[7vw] border-3 border-white rounded-full px-10 pt-3 text-white uppercase'>Projects</Link>
      <Link to={"/agence"} className='hover:border-[#D3FD50] hover:text-[#D3FD50] text-[6vw] leading-[7vw] border-3 border-white text-white rounded-full px-10 pt-3 uppercase'>Agence</Link>
    </div>
  )
}

export default HomeBottomText
