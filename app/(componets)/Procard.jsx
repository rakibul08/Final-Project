import Image from 'next/image'
import Heading from './Heading'
import {freshFoodAndJuices} from "../dammy/juice"


const Procard = () => {
  return (
   <div className='grid grid-cols-3 gap-3'>
    { 
        freshFoodAndJuices.map((item)=>(

<div key={item.id} className=" ">
    <div   className=" hover:border-2 border-[#80B500] hover:transition bg-[rgba(255,255,255,0.65)] shadow-2xl">
        <Image src={item.image} alt='' className='w-full  h-56 mb-2'  width={50} height={0}/>
        <div className=" text-center py-2 items-center justify-between">
            <p className='text-sm font-normal'>Rating       <span className='bg-[#ebfcc4] text-xs px-2 text-[#80B500] rounded-2xl'>{item.rating}</span></p>
        
       <Heading as={"h2"} text={item.name} className={"text-[#232323] text-base font-bold py-2"}/>
       <p className='text-[#80B500] font-bold text-base'>$ {item.price}.00</p>
       </div>

    </div>
    
</div>
    ))
        
    }
    </div>
  )
}

export default Procard