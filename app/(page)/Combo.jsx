
import Container from "../(componets)/Container"
import Flex from "../(componets)/Flex"
import Image from 'next/image'
import fig from "../../public/asset/fig.png"
import Heading from '../(componets)/Heading'
import Button from "../(componets)/Button"
import Link from "next/link"
const Combo = () => {
  return (
    <div className='py-10 bg-[#F7F5EB]'>
            
            <Container>
                  <Flex className={"justify-between items-center"}>
                    <div className="w-1/2">
                             <Image className='w-90' src={fig} alt='image' height={100} width={100}/>
                    </div>
                    <div className="w-1/2">
                    <p className='text-[#80B500] font-bold text-base'>Todays Hot Deals</p>
                    <Heading as={"h1"} text={"Original Stock Honey Combo Package"} className={"text-[#232323] text-6xl leading-20 py-3.5 "}/>
                    <p className='text-[#546375] text-base  leading-10 font-normal'>Cur tantas regiones barbarorum obiit, tot maria transmist
summo bono fruitur id est voluptate barbarorum  </p>


<div className="mt-6">
   <Link className="py-4 text-[#FFFF] text-base font-bold px-6 bg-[#80B500]" href={"/shop"}>Shop Now</Link>
   <Link className="py-4 underline text-base px-6 font-bold text-[#80B500]" href={""}>Deal of The Day</Link>
</div>
                    </div>
                  </Flex>
            </Container>

    </div>
  )
}

export default Combo