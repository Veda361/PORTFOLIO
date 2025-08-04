import React from 'react'
import hero_img from '../assets/hero_img.png'; // Import the image 
import logo_img from '../assets/anzo_logo.png';
// import Tilttext from '../Componnets/TiltText';
import Page1Botoom from '../Componnets/Page1Botoom';
import TiltText from '../Componnets/TiltText'


const Page1 = () => {
  return (
    <div className='h-screen w-screen flex items-center justify-center bg-white'>
        <div className='h-full w-full overflow-hidden px-3 py-2'>
              <img src={hero_img} alt="Hero" className="h-full w-full shadow-xl shadow-gray-500 object-cover rounded-[25px] scale-100" />
               <img src={logo_img} alt="logo" 
         className="absolute top-10 left-10 w-14 h-15 z-10 ml-10 mt-10" />
               <TiltText />
               <Page1Botoom />
        </div>
    </div>
  )
}
export default Page1