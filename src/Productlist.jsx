import React,{useState} from "react";
import Productshow from "./Productshow";
import { getproductList } from "./api";
import { useEffect} from "react";
import Loading from "./Loading";
import {Link} from "react-router-dom";

export default function Productlist() {
    const [searchTerm, setSearchTerm] = useState("");
    const [productList, setproductList] =useState([]);

    useEffect(()=>{
        getproductList().then((res)=>{
            setproductList(res)
        }   ) },[])

    const alldata = productList.filter((item) =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const [sort , setSort] = useState("default");
     if(sort === "name"){
        alldata.sort((a,b)=>{
            return (a.title - b.title ) ? 1 : -1;
        });
     }else if(sort === "highestprice"){
        alldata.sort((a,b)=>{
            return (b.price - a.price)
        });
     }else if (sort === "lowestprice"){
        alldata.sort((a,b)=>{
            return (a.price - b.price)
        })
     }else if (sort === "rating"){
    alldata.sort((a,b)=>{
            return a.rating - b.rating;
       });
     }

    return(
        <div className="max-w-6xl mx-auto px-9 py-10 bg-amber-400 grow my-4">
         <div className="md:flex mx-auto p-4  items-center justify-end gap-y-5 gap-2 text-right md:my-4" >
          <input type="text" value={searchTerm} placeholder="Search"  className="border text-2xl rounded-lg pl-2 md:w-1/2" onChange={(e)=>{setSearchTerm(e.target.value)}}/>
          <select value={sort} className="border rounded-sm text-2xl my-2 gap-2 " onChange={(e)=>{setSort(e.target.value)}}>
            <option value="default">Default sort</option>
            <option value="name">sort by name</option>
            <option value="highestprice">sort by highest price</option>
            <option value="lowestprice">sort by lowest price</option>
            <option value="rating">sort by rating</option>
          </select>
          </div>
          {alldata.length > 1 && <Productshow data={alldata}/>}
          {alldata.length === 0 && <Loading/>}
        </div>
    )
}