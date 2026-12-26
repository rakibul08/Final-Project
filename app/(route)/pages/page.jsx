import React from 'react'
import Heading from "../../(componets)/Heading"
import Container from '../../(componets)/Container'
import Image from 'next/image'
import img from "../../../public/asset/Cinnamon.png"
import Link from 'next/link'

const page = () => {
  return (
    <>
    <div className='pt-40 pb-3 bg-[#F7F5EB]'>
       <Container>
        <Heading as={"h1"} className={"text-[#232323]  text-6xl font-bold"} text={"Login Page"}/>
        <div className="breadcrumbs text-sm">
  <ul>
    <li><Link href={"/"}>Home</Link></li>
    <li><a>Page</a></li>
   
  </ul>
</div>
       </Container>
       <Image src={img} alt='image' className='ml-9' height={100} width={100}/>
    </div>
    
</>
  )
}


export default page