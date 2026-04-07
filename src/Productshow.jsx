import React from "react";
import Product from "./Product";
export default function Productshow({products}) {
  <div className="bg-amber-400">
    { products.map(function(item){
      return(
        <Product
         title={item.title}
         category={item.category}
         img={item.img}></Product>
      );
    })}
  </div>
}