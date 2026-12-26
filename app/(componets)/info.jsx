import React from 'react'

import {infodata}  from "../dammy/info"
import { IoIosContact } from 'react-icons/io'
const info = () => {
  return (
     <div className="">
        {infodata.map((data)=>(
 <div key={data.id} className=" flex  items-center gap-4 p-2 rounded-3xl hover:bg-[#A8B324] border border-[#79747E] mt-2">
                 <p className='bg-[#80B500]  rounded-full border border-[#79747E]'><IoIosContact  className='text-6xl  text-[#79747E]'/></p> 
                  <ul>
                    <p className='text-[#232323] font-bold text-base'>{data.name}</p>
                    <p className='text-[#666E77] text-base font-normal py-2'>{data.title}</p>
                  </ul>
                </div>
        ))}
       
     </div>
  )
}

export default info