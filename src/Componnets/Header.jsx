import React from 'react'
import 'remixicon/fonts/remixicon.css'


const Header = () => {
  return (
    <div className='absolute w-full z-10 py-14 px-10 flex items-center justify-end'>
        <button className='bg-slate-600 px-3 py-1 rounded-full text-white border-2 text-wrap hover:bg-gray-800 '>Hire me</button>
        <i class="ri-more-2-fill text-2xl text-white ml-2 "></i>
    </div>
  )
}

export default Header