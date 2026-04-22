import React from "react";
import {Link} from "react-router-dom";

export default function Product({thumbnail,id,title,category,price}){
    return(
       <div className="bg-gray-600  border-amber-600 p-4 rounded-lg">
        <div className="w-full aspect-square bg-white">
          <img className="w-full h-full object-cover" src={thumbnail} alt={title}/>
        </div>
        <h1>hii i am abhi</h1>
        <h1 className="text-2xl">{title}</h1>
        <p className="text-lg">{category}</p>
        <p className="text-2xl font-bold">${price.toFixed(2)}</p>
        <Link to={`/detail/${id}`}>View Details</Link>
       </div>
    );
}
 