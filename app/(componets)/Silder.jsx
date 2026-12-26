import React from 'react'
import Heading from './Heading'
import Image from 'next/image'
import profileOne from "../../public/asset/proflieone.png"

const Silder = () => {
  return (
    <div className='py-24'>
        <div className="carousel h-125 w-full">
  <div id="slide1" className="carousel-item relative shadow-2xl bg-[rgba(255,255,255,0.97)] py-2 flex justify-center items-center w-full">
   <div className="w-250 mx-auto">
    <Image alt='ProfileImage' className='bg-[#E0E0E5] p-2 rounded-full mx-auto mb-5 h-30' src={profileOne}  height={100} width={100}/>
    <Heading as={"h2"} className="text-[#222D39] text-lg font-bold text-center" text={"Lurch Schpellchek"}/>
   <p className='text-[#959CB1] text-sm text-center py-2 font-normal'>UI/UX designer</p>
   <p className='text-center text-[#5C727D] text-base font-normal leading-7.5'>What a load of rubbish bits and bobs pear shaped owt to do with me bubble and squeak jolly 
good morish tinkety tonk old fruit, car boot my good sir buggered plastered cheeky David, 
haggle young delinquent say so I said bite your arm off easy peasy. Skive off it's all gone to pot 
buggered.</p>
   </div>

    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
      <a href="#slide4" className="btn  btn-circle">❮</a>
      <a href="#slide2" className="btn btn-circle">❯</a>
    </div>
  </div>
  <div id="slide2" className="carousel-item py-2 flex justify-center items-center bg-[rgba(255,255,255,0.97)] relative w-full">
     <div className="w-250 mx-auto">
    <Image alt='ProfileImage' className='bg-[#E0E0E5] p-2 rounded-full mx-auto mb-5 h-30' src={profileOne}  height={100} width={100}/>
    <Heading as={"h2"} className="text-[#222D39] text-lg font-bold text-center" text={"• Caleb Morgan"}/>
   <p className='text-[#959CB1] text-sm text-center py-2 font-normal'>UI/UX designer</p>
   <p className='text-center text-[#5C727D] text-base font-normal leading-7.5'>What a load of rubbish bits and bobs pear shaped owt to do with me bubble and squeak jolly 
good morish tinkety tonk old fruit, car boot my good sir buggered plastered cheeky David, 
haggle young delinquent say so I said bite your arm off easy peasy. Skive off it's all gone to pot 
buggered.</p>
   </div>
    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
      <a href="#slide1" className="btn btn-circle">❮</a>
      <a href="#slide3" className="btn btn-circle">❯</a>
    </div>
  </div>
  <div id="slide3" className="carousel-item relative w-full">
    <img
      alt="Tailwind CSS slide example"
      src="https://img.daisyui.com/images/stock/photo-1414694762283-acccc27bca85.webp"
      className="w-full" />
    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
      <a href="#slide2" className="btn btn-circle">❮</a>
      <a href="#slide4" className="btn btn-circle">❯</a>
    </div>
  </div>
  <div id="slide4" className="carousel-item relative w-full">
    <img
      alt="Tailwind CSS slide example"
      src="https://img.daisyui.com/images/stock/photo-1665553365602-b2fb8e5d1707.webp"
      className="w-full" />
    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
      <a href="#slide3" className="btn btn-circle">❮</a>
      <a href="#slide1" className="btn btn-circle">❯</a>
    </div>
  </div>
</div>
    </div>
  )
}

export default Silder