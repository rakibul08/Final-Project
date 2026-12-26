import React from 'react'
import Container from '../(componets)/Container'
import Flex from '../(componets)/Flex'
import Button from '../(componets)/Button'
import { MoveUpRight } from 'lucide-react'
import Image from 'next/image'
import cardimg from "../../public/asset/orange.png"
import modimg from "../../public/asset/mod.png"
import caimg from "../../public/asset/ca.png"
import Heading from '../(componets)/Heading'
import Product from "../(componets)/Product"

const Card = () => {
  return (
    <div className=' py-3.5'>
       <Container>
        <Flex className={'gap-2'}>
                <div className="flex items-center  p-2 bg-[#FE9900]">
                  <div className="">
                    <p className='text-xs py-4 text-[#FFFF] font-bold'>HOT SALES</p>
                    <p className='text-4xl text-[#FFFF] font-bold'>Big Sale</p>
                    <p className='text-4xl text-[#FFFF] font-bold py-4'>Mango & juci</p>
                    <Button btn={"BUY NOW "} icon={<MoveUpRight />} className={"text-sm text-[#FFFF] flex items-center gap-2 font-normal"}/>
                  </div>
                  <div className="">
                    <Image src={cardimg} alt='cardimg' height={0} width={0}/>
                  </div>
                </div>
                <div className="flex items-center  p-2 bg-[#113001]">
                  <div className="">
                    <p className='text-xs text-[#FFFF] font-bold py-4'>HOT SALES</p>
                    <p className='text-4xl text-[#FFFF] font-bold'>Save 20%</p>
                    <p className='text-4xl text-[#FFFF] font-bold py-4'>Every Order</p>
                    <Button btn={"BUY NOW "} icon={<MoveUpRight />} className={"text-sm text-[#FFFF] flex items-center gap-2 font-normal"}/>
                  </div>
                  <div className="">
                    <Image src={modimg} alt='cardimg' height={0} width={0}/>
                  </div>
                </div>
                <div className="flex items-center  p-2 bg-[#80B500]">
                  <div className="">
                    <p className='text-xs text-[#FFFF] font-bold my-4'>HERBAL POWDER</p>
                    <p className='text-4xl py-3 text-[#FFFF] font-bold'>Up To 20%</p>
                    <p className='text-4xl text-[#FFFF] font-bold'>Every Packge</p>
                    <Button btn={"BUY NOW "} icon={<MoveUpRight />} className={"text-sm text-[#FFFF] flex items-center gap-2 font-normal"}/>
                  </div>
                  <div className="">
                    <Image src={caimg} alt='cardimg' height={0} width={0}/>
                  </div>
                </div>
          
        </Flex>

        <div className="mt-4 py-4">
            <Heading className={"text-5xl font-bold text-center text-[#000000] py-4"} as={"h1"} text={"Featured Products"}/>
            <p className={"text-[#546375] text-center font-normal text-base"}>A highly efficient slip-ring scanner for today's diagnostic requirements.</p>

            <div className="mt-3 ">
               
                  <div className="">
                      <Product/>    
                    </div>               
              
            </div>
        </div>
       </Container>
    </div>
  )
}

export default Card