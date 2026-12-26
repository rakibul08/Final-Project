"use client"
import Image from "next/image"
import Container from "../(componets)/Container"
import Flex from "../(componets)/Flex"
import Button from "../(componets)/Button"
import Heart from "../(componets)/Heart"
import navlogu from "../../public/asset/navlogo.png"
import Link from "next/link"
import {manu} from "../dammy/manu"
import { ShoppingCart, User } from "lucide-react"



const Header = () => {
  return (
    <div className={"py-6.5 bg-[#FFFFFF]"}>
        <Container>
            <Flex className={"justify-between items-center "}>
              <div className="">
                  <Image src={navlogu} height={200} width={200} alt="navlogu"/>

              </div>
                <ul className="flex gap-x-6">
                    {manu.map((manuitem)=>(
                        <li className="text-base hover:text-[#80B500] transition text-[#0A2C3D] font-bold" key={manuitem.id}>
                            <Link href={manuitem.url}>{manuitem.name}</Link>
                            
                            </li>
                    ))}
                </ul>
                <ul className="flex items-center gap-6">
                        <Heart/>
                    <li className="p-4 text-[#FFFFFF] bg-[#80B500] rounded-3xl "><User /></li>

                    <li className="p-4 text-[#d2ec94] bg-[#A8B324] rounded-3xl "  ><ShoppingCart /></li>
                </ul>
                <Button  className={"bg-[#80B500] text-[#FFFFFF] font-bold text-sm "} btn={"GET A QUATE"}/>
            </Flex>
        </Container>
    </div>
  )
}

export default Header