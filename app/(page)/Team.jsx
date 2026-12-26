import React from 'react'
import Heading from '../(componets)/Heading'
import Flex from '../(componets)/Flex'
import Image from 'next/image'
import TeamMember from "../../public/asset/memberone.png"
import TeamMembertwo from "../../public/asset/membertwo.png"
import TeamMemberthree from "../../public/asset/membethree.png"
import { FaFacebookF } from "react-icons/fa";
import { CiInstagram, CiTwitter } from 'react-icons/ci'


const Team = () => {
  return (
    <div className='py-30'>

        <div className="">
                  <Heading className={"text-5xl py-2 text-[#232323] font-bold text-center"} as={"h1"} text={"Team Member"}/>
                  <p className='text-[#546375] py-2 text-base font-normal text-center'>A highly efficient slip-ring scanner for today's diagnostic requirements.</p>
        </div>

        <div className="mt-10 mb-7">
             <Flex className={"justify-between"}>
              <div className="">
                <Image className='rounded-[100%] h-full' src={TeamMember} alt='TeamMember' width={300} height={100}/>
                <Heading className={"text-3xl text-center font-bold text-[#232323] py-2"} text={"John Abraham"} as={"h1"}/>
                   <p className='text-xl text-center text-[#80B500] font-normal'>Consultant</p>


                   <div className="flex justify-center gap-6 mt-4">
                   <FaFacebookF className='h-10 w-10 rounded-3xl  bg-[#eaffb9] hover:text-[#FFFFFF] hover:bg-[#80B500] text-[#232332] py-2' />
                   <CiTwitter className='h-10 w-10 rounded-3xl  bg-[#eaffb9] hover:text-[#FFFFFF] hover:bg-[#80B500] text-[#232332] py-2'  />
                   <CiInstagram className='h-10 w-10 rounded-3xl  bg-[#eaffb9] hover:text-[#FFFFFF] hover:bg-[#80B500] text-[#232332] py-2' />
                   </div>

              </div>
              <div className="">
                <Image className='rounded-[100%] h-full' src={TeamMembertwo} alt='TeamMember' width={300} height={100}/>
                <Heading className={"text-3xl text-center font-bold text-[#232323] py-2"} text={"Liam Carter"} as={"h1"}/>
                   <p className='text-xl text-center text-[#80B500] font-normal'>Organizer</p>


                   <div className="flex justify-center gap-6 mt-4">
                   <FaFacebookF className='h-10 w-10 rounded-3xl  bg-[#eaffb9] hover:text-[#FFFFFF] hover:bg-[#80B500] text-[#232332] py-2' />
                   <CiTwitter className='h-10 w-10 rounded-3xl  bg-[#eaffb9] hover:text-[#FFFFFF] hover:bg-[#80B500] text-[#232332] py-2'  />
                   <CiInstagram className='h-10 w-10 rounded-3xl  bg-[#eaffb9] hover:text-[#FFFFFF] hover:bg-[#80B500] text-[#232332] py-2' />
                   </div>

              </div>
              <div className="">
                <Image className='rounded-[100%] h-full' src={TeamMemberthree} alt='TeamMember' width={300} height={100}/>
                <Heading className={"text-3xl text-center font-bold text-[#232323] py-2"} text={"Daniel Foster"} as={"h1"}/>
                   <p className='text-xl text-center text-[#80B500] font-normal'>Consultant</p>


                   <div className="flex justify-center gap-6 mt-4">
                   <FaFacebookF className='h-10 w-10 rounded-3xl  bg-[#eaffb9] hover:text-[#FFFFFF] hover:bg-[#80B500] text-[#232332] py-2' />
                   <CiTwitter className='h-10 w-10 rounded-3xl  bg-[#eaffb9] hover:text-[#FFFFFF] hover:bg-[#80B500] text-[#232332] py-2'  />
                   <CiInstagram className='h-10 w-10 rounded-3xl  bg-[#eaffb9] hover:text-[#FFFFFF] hover:bg-[#80B500] text-[#232332] py-2' />
                   </div>

              </div>
             </Flex>
        </div>
    </div>


  )
}

export default Team