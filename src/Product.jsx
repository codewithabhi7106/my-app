import React from "react";
export default function Product({title,category}){
    return(
       <div>
        <h1> heading {title}</h1>
        <p>{category}</p>
       </div>
    );
}
 