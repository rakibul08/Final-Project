import React from "react";
import Container from "../(componets)/Container";
import Flex from "../(componets)/Flex";
import Image from "next/image";
import rightImage from "../../public/asset/right.png"
import BannerImage from "../../public/asset/Banner.png"
import Heading from "../(componets)/Heading";
import Button from "../(componets)/Button";
import { ArrowRight } from "lucide-react";


const Banner = () => {
  return (
    <div className="bg-[#F7F5EB] py-25">
      <Container>
        <Flex className={"items-center"}>
          <div className="w-1/2">
         <div className="flex gap-2 items-center">
            <Image src={rightImage} alt="rightImage" height={20} width={20}/>
          <p className="text-[#232323] text-lg font-normal ">100% genuine Products</p>
         </div>
         <Heading className={"text-[#232323] leading-[1.2] text-7xl font-bold  py-5"} text={"Tasty & Healthy organic Food"} as={"h1"}/>
         <Button btn={"Explore Products"} className={"flex gap-1 bg-[#80B500] text-[#F9F4EE] mt-5"} icon={<ArrowRight />}/>
          </div>
          <div className="w-1/2">
          <Image src={BannerImage} alt="BannerRightSideImage" width={0} height={0} className="w-full" />
          </div>
        </Flex>
      </Container>
    </div>
  );
};

export default Banner;
