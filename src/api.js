import axios from "axios";

export function getproductData(id){
    return axios.get(`https://dummyjson.com/products/${id}`).then((res)=>{
        return res.data;
    });
}
export function getproductList(){
    return axios.get("https://dummyjson.com/products").then((res)=>{
        return res.data.products;
    })
}