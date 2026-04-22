import React from "react";
import { useParams,Link} from "react-router-dom";
import { getproductData } from "./api";
import { useEffect ,useState} from "react";
import Loading from "./Loading";

export default function ProjectDetail({onAddCart}){
    const id = +useParams().sku;
    const [loading , setloading ]= useState(true);
    const [product, setproduct]= useState();
    const [count ,setcount]= useState(1);

  useEffect(()=>{
    getproductData(id).then((product)=>{
        setproduct(product)
        setloading(false);
        setcount(1);
    }).catch(()=>{
        setloading(true);
    })},[id]);


    if(loading){
       return <Loading/>;
    }
    if (!product){
        return <div className="text-4xl  text-red-200 h-100vh">Product not found .</div>
    }else{
        return(
            <div className="flex flex-col items-center justify-center bg-amber-200 min-h-screen">
              <div className=" flex flex-col md:flex-row bg-amber-600 p-4 m-2 rounded-lg md:max-w-6xl">
                <div className="w-full aspect-square bg-yellow-300">
                    <img className="w-full h-full object-cover" src={product.thumbnail} alt={product.title}/>
                </div>
                <div className="flex flex-col justify-center p-8">
                <h1 className="text-4xl font-bold">{product.title}</h1>
                <p className="text-3xl">{product.category}</p>
                <p className="text-xl">${product.price}</p>
                <p className="text-2xl ">{product.description}</p>
                <div className="flex flex-col md:flex-row gap-2 md:items-center items-start">
                    
                  <div>
                    <button className="p-4 text-2xl"
                    onClick={()=>{
                      if(count>1){
                      setcount(count-1)}}}>-</button>
                    <input type="number" 
                    value={count}
                     className="border border-black w-14 m-2 p-4 rounded-md px-2 text-xl" min={1}
                     onChange={(e)=>{setcount(parseInt(e.target.value))}}/>
                    <button className="p-4 text-2xl"
                    onClick={()=>{setcount(count+1)}}>+</button>
                  </div>
                  
                    <button className="bg-amber-500 hover:bg-amber-700  font-bold text-xl py-4 px-8 rounded"
                        onClick={()=>{
                         onAddCart(id,count) ;
                         setcount(1);  
                        }}>
                        Add to Cart</button>
                </div>
                </div>
              </div>
              <div className="bg-amber-600 flex justify-between w-full max-w-6xl p-4 m-2 rounded-lg">
               <Link className="text-2xl font-bold" to={`/detail/${id-1}`}>Preview</Link>
               <Link className="text-2xl font-bold" to={`/detail/${id+1}`}>next</Link>
              </div>
            </div>
        )}
    };

