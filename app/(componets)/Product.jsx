import Image from 'next/image'
import Heading from './Heading'
import {organicProducts }from "../dammy/product"
const Product = () => {
  return (
    <div className='grid grid-cols-4 gap-3'>
    { 
        organicProducts.map((item)=>(

<div key={item.id} className=" ">
    <div   className="p-3 hover:border-2 border-[#80B500] hover:transition bg-[rgba(255,255,255,0.65)] shadow-2xl">
        <Image src={item.image} alt='' className='w-full  h-56 mb-2'  width={50} height={0}/>
        <div className="flex py-2 items-center justify-between">
            <p className='text-sm font-normal'>Rating       <span className='bg-[#ebfcc4] text-xs px-2 text-[#80B500] rounded-2xl'>{item.rating}</span></p>
            <p className='bg-[#80B500] rounded-br-full rounded-tl-full text-[#FFFF] px-7 py-2'>{item.discount}%</p>
        </div>
       <Heading as={"h2"} text={item.name} className={"text-[#232323] text-base font-bold py-2"}/>
       <p className='text-[#80B500] font-bold text-base'>{item.price}</p>
       

    </div>
    
</div>
    ))
        
    }
    </div>
  )
}

export default Product 