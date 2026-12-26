import React from 'react'
import Flex from '../(componets)/Flex'
import Button from '../(componets)/Button'
import { FaLongArrowAltRight } from 'react-icons/fa'

const Contact = () => {
  return (
    <div>
        <Flex className={"justify-between gap-2 mb-3"} >
            <fieldset className="fieldset w-[50%]">
  <label className="label" htmlFor="name">First Name</label>
  <input type="text" id="name" className="input w-full" placeholder="First Name" />
</fieldset>
<fieldset  className="w-[50%] fieldset">
  <label className="label" htmlFor="name">Last Name</label>
  <input type="text" id="name" className="input  w-full" placeholder="Last Name" />
</fieldset>
        </Flex>
        <Flex className={"justify-between gap-2 mt-3"} >
            <fieldset className="fieldset w-[50%]">
  
  <input type="text" id="name" className="input  w-full" placeholder="Email Address" />
</fieldset>
<fieldset  className="w-[50%] fieldset">

  <input type="text" id="name" className="input w-full" placeholder="Phone Number" />
</fieldset>
        </Flex>
        <fieldset className="fieldset bg-[#F5F5F7]  mt-4 w-full">
  <select defaultValue="Choose Product" className="select text-[#79747E] w-full">
    <option className='text-[#79747E] bg-[#F5F5F7] text-base font-normal' disabled={true}>Choose Product</option>
    <option className='text-[#79747E] bg-[#F5F5F7] text-base font-normal'>No product</option>
    <option className='text-[#79747E] bg-[#F5F5F7] text-base font-normal'>No product</option>
    <option className='text-[#79747E] bg-[#F5F5F7] text-base font-normal'>No product</option>
  </select>
</fieldset>
<textarea className="textarea bg-[#F5F5F7] w-full h-40 pt-5 pl-5 mt-4" placeholder="Enter Messege"></textarea>



<Button className={"bg-[#80B500] flex gap-2 items-center py-4 px-7 text-[#79747E] border-2 text-lg border-[#79747E] mt-16"} icon={<FaLongArrowAltRight />} btn={"Submit Request"}/>
    </div>
  )
}

export default Contact