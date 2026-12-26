import React from 'react'
import Container from '../(componets)/Container'
import Flex from '../(componets)/Flex'
import Heading from '../(componets)/Heading'
import Image from 'next/image'
import footer  from '../../public/asset/footer.png'


const Footer = () => {
  return (
    <div className="py-24 bg-[#171B2A]">
             <Container>

              <Flex className={"justify-between gap-8"}>
                <div className="w-[25%]">
                   <Heading text={"About Us."} as={"h2"} className={"text-2xl text-[#FFFFFF] py-2"} />
                    <p className='text-base text-[#FFFF] font-normal'>orporate clients and leisure travelers has
been relying on Groundlink for dependable
safe, and professional chauffeured car
service in major cities across World. Indeed
it has been more than one decade and five
years that Groundlink</p>
                </div>

                <div className="w-[25%]">
                     <Heading text={"Useful Links"} as={"h2"} className={"text-2xl text-[#FFFFFF] py-1 font-bold"} />
                     <p className='text-base text-[#FFFF] font-normal'>About</p>
                     <p className='text-base text-[#FFFF] font-normal py-1'>News</p>
                     <p className='text-base text-[#FFFF] font-normal py-1'>News</p>
                     <p className='text-base text-[#FFFF] font-normal py-1'>Partners</p>
                     <p className='text-base text-[#FFFF] font-normal py-1'>Room Details</p>
                     <p className='text-base text-[#FFFF] font-normal py-1'>Gallery</p>
                     <p className='text-base text-[#FFFF] font-normal py-1'>Contacts</p>
                </div>
                <div className="w-[25%]">
                     <Heading text={"Useful Links"} as={"h2"} className={"text-2xl text-[#FFFFFF] py-1 font-bold"} />
                     <p className='text-base text-[#FFFF] font-normal'>Help?</p>
                     <p className='text-base text-[#FFFF] font-normal py-1'>FAQ</p>
                     <p className='text-base text-[#FFFF] font-normal py-1'>Term & conditions</p>
                     <p className='text-base text-[#FFFF] font-normal py-1'>Reporting</p>
                     <p className='text-base text-[#FFFF] font-normal py-1'>Documentation</p>
                     <p className='text-base text-[#FFFF] font-normal py-1'> Support Policy</p>
                     <p className='text-base text-[#FFFF] font-normal py-1'>Privacy</p>
                </div>
                <div className="w-[25%]">
                    <div className="flex gap-2">
                        <Image src={footer} alt='footer' height={20} width={20}/>
                          <Heading text={"Useful Links"} as={"h2"} className={"text-2xl text-[#FFFFFF] py-1 font-normal"} />
                        </div> 
                     <p className='text-base text-[#FFFF] font-normal py-3'>We are a team of designers and developers 
create high quality Magento, Prestashop, </p>
                     
                </div>
              </Flex>
             </Container>
    </div>
  )
}

export default Footer