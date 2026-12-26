import Image from "next/image"
import Container from "../../(componets)/Container"
import Flex from "../../(componets)/Flex"
import imgs from "../../../public/asset/Cinnamon.png"
import Link from "next/link"
import Heading from "../../(componets)/Heading"
import { AiFillWindows } from "react-icons/ai"
import { MdFilterList } from "react-icons/md"
import { CiSearch } from "react-icons/ci"
import Procard from "../../(componets)/Procard"

const page = () => {
  return (
    <>
    <div className='pt-40 pb-3 bg-[#767676]'>
        <Container>

            
                <h1 className="text-4xl text-white">Shop Now</h1>
                 <div className="breadcrumbs text-sm">
  <ul>
    <li><Link href={"/"}>Home</Link></li>
    <li><a>Shop</a></li>
    
  </ul>
</div>

        </Container>
        <Image src={imgs} alt='image' className='ml-9 mt-6' height={100} width={100}/>
    </div>
    <div className="py-32">
      <Container>
                  <Flex className={"justify-between"}>
                    <div className="w-[40%]">
                      <Heading as={"h2"} className={"text-[#232323] text-2xl font-bold"} text={"Organic Fresh Food Fresh Juices"}/>
                      <p className="text-[#666E77] text-base font-normal">About 9,620 results (0.62 seconds) </p>
                    </div>
                    <div className="w-[60%] flex items-center justify-between">
                      <div className="flex items-center gap-8">
                                             <label className="text-[#0A2C3D] text-base font-normal" htmlFor=""> Per Page:</label>
                      <select defaultValue="Pick an OS" className="select w-20 select-warning">
  <option disabled={true}></option>
  <option>1</option>
  <option>2</option>
  <option>4</option>
  <option>5</option>
  <option>6</option>
  <option>7</option>
  <option>8</option>
  <option>9</option>
  <option>10</option>
</select>
                      </div>
                      <div className="flex items-center gap-8">
                                             <label className="text-[#0A2C3D] text-base font-normal" htmlFor=""> Sort By:</label>
                      <select defaultValue="Pick an OS" className="select w-30 select-warning">
  <option >Best Match</option>
  
</select>
                      </div>
                      <AiFillWindows className="bg-[rgba(255,255,255,0.6)] text-5xl p-2  shadow-2xl"/>
                             <MdFilterList  className="bg-[rgba(255,255,255,0.6)] text-5xl p-2  shadow-2xl"/>
                             <div className="join">
  <div>
    <label className="input validator join-item">
      
      <input type="email" placeholder="Search" required />
    </label>
  </div>
  <button className="btn bg-[#80B500] join-item"><CiSearch className="text-[#FFFFFF]" /></button>
</div>
                    </div>
                  </Flex>



                  <div className="mt-10">
                    <Procard/>
                  </div>

      </Container>
    </div>

</>

  )
}

export default page