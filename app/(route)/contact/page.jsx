import React from 'react'
import Heading from "../../(componets)/Heading"
import Container from '../../(componets)/Container'
import Image from 'next/image'
import img from "../../../public/asset/Cinnamon.png"
import Link from 'next/link'
import Flex from '../../(componets)/Flex'
import Info from '../../(componets)/info'
import Contact from '../../(page)/Contact'



const page = () => {
  return (
    <div className="">
       <div className='pt-40 pb-3 bg-[#F7F5EB]'>
       <Container cl>
        <Heading as={"h1"} className={"text-[#232323]  text-6xl font-bold"} text={"contact Page"}/>
        <div className="breadcrumbs text-sm">
  <ul>
    <li><Link href={"/"}>Home</Link></li>
    <li><a>contact</a></li>
   
  </ul>
</div>
       </Container>
       <Image src={img} alt='image' className='ml-9' height={100} width={100}/>
    </div>
    <div className="py-30 bg-[#E2E2EB] ">
     <Container className={"bg-[rgb(255,255,255)] border-2 border-[#79747E] shadow-2xl p-6"}>
        <Flex className={"justify-between items-center gap-x-7"}>
          <div className="w-[40%] p-2  ">
            <Heading as={"h1"} className={"text-5xl text-[#232323] font-bold leading-15"} text={"Feel free to contact us for any query."}/>
           <Info/>
          </div>
          <div className="w-[60%] ">

            <Contact/>
          </div>
        </Flex>
      </Container>
    </div>
    </div>
    
  )
}

export default page