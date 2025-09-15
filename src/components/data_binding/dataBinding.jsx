import { useState } from "react";
import "../data_binding/dataBinding.css";

 function DataBindingDemo(){

    const [product] =useState({
        Name:"Redmi 10pro",
        price:14000,
        stock:true,
        cities:["Hyderabad","Chennai","Mumbai"],
        Rating:{rate:4.6,count:5700}
    })



    return(
        <div>

         <h3>Product details</h3>

         <dl>
            <dt>Product Name</dt>
            <dd>{product.Name}</dd>
            <dt>Price</dt>
            <dd>{product.price}</dd>
            <dt>Stock</dt>
            <dd>{(product.stock===true)?"Avalable":"out-of-stock"}</dd>
            <dt>Cities</dt>
            <dd>
                <ul>
                    {product.cities.map((city,index)=><li key={index}>{city}</li>)}
                </ul>
            </dd>

            <dt>Ratings</dt>
            <dd>{product.Rating.rate} [{product.Rating.count}]</dd>

         </dl>
        

        </div>
    )
}

export default DataBindingDemo;