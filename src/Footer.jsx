import React from "react";
import { FaFacebook } from "react-icons/fa";
import { GrInstagram } from "react-icons/gr";
import { FaWhatsapp } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";

export default function Footer(){
    return (
      <div className="bg-gray-700 p-6 max-w-screen">
       <div className=" text-amber-500 flex flex-col md:flex-row items-center justify-evenly md:max-w-6xl  gap-4">
          <div className="flex gap-9 text-4xl center justify-between">
            <FaFacebook />
            <GrInstagram />
            <FaSquareXTwitter />
            <FaWhatsapp/>
          </div>
          <h1>@2023 My App. All rights reserved.</h1>
        </div>
       </div>
    )
}