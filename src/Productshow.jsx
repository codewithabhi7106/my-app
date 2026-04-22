import React from "react";
import Product from "./Product";
export default function Productshow({data}) {

  console.log(data)
      return(
      <div className=" grid  sm:grid-cols-2 md:grid-cols-3 gap-2  space-y-2 bg-orange-500 max-w-6xl px-9 py-12 mb-6">
      {data.map(function(item){
        return <Product
        key={item.sku}
        {...item}
      />})}
      </div>)
}