import { useEffect, useState } from "react";

export function LoadProduct(){

    const[products,setProducts] = useState("");

    useEffect(()=>{
      
         axios.get(`https://fakestoreapi.com/products/category/${params.category}`)
        .then(response=>{
            setProducts(response.data);
       
       })
       
    });
      
    return(
        <div>
            products
        </div>
    )
}