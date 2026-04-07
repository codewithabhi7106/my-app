import React from "react";
import Productshow from "./Productshow";
export default function Productlist() {
    const alldata=[
        {
         id:1,
         title:"mobile stand",
         category:"this is best mobile stand .",
        },{
         id:2,
         title:"mug",
         category:"this is osam coffee mug ", 
        }
    ]
    return(
        <Productshow products={alldata}/>
    )
}