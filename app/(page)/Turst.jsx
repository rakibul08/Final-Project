import React from 'react'
import Container from '../(componets)/Container'
import Flex from '../(componets)/Flex'
import Heading from '../(componets)/Heading'

const Turst = () => {
  return (
    <div className='py-30'>
       <Container>
    
           <div className="w-1/2">
             <p className='text-[#80B500] text-lg font-bold'>Know More About Shop</p>
            <Heading className={"text-[#232323] py-4 leading-19 text-6xl font-bold"} as={"h1"} text={"Trusted Organic Food Store For People"}/>
            <p className='text-[#546375] py-3 text-xl font-normal'>Buy natural, sustainable and chemicalfree products from local
the country. We are a strong community of 100,000+</p>
            <p className='text-[#546375] py-3 text-xl font-normal'>sellers who aspire to be good, do good, and spread goodness. We
democratic, self-sustaining, two-sided marketplace which thrives
on trust and is built on community and quality content.</p>
<div className="">
    <p className='text-[#232323] text-lg font-bold'>Jerry Henson</p>
    <p className='text-[#546375] py-1 text-base
     font-normal'>/ Shop Director</p>
</div>
           </div>
        
       </Container>
    </div>
  )
}

export default Turst