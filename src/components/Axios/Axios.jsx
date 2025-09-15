import { useEffect, useState } from "react";
import "../fetch-demo/fetch-demo.css";
import axios from "axios";

export function FetchDemo(){

    const[product,setProduct] =useState({

        title:"",
        price:0,
        rating:{rate:0,ratings:0,reviews:0},
        productDetails:{Mobile:"",Operating_System:"",RAM_Memory:""},
        image:"",
        offers:[]
    });


     function FetchProduct(){

        axios.get("product.json")
        .then(response=>{
            setProduct(response.data);
        })

     }

           useEffect(()=>{
            FetchProduct();
           },[]);

           return(

            <div className="container-fluid">
                <div className="row">

                      <div className="col-3 mt-3">
                        <img src={product.image} width="300px"/>
                      </div>


                      <div className="col-9">

                           <h3>{product.title}</h3>

                           <div className="">
                            <span className="bg-success badge text-white rounded-5">{product.rating.rate.toLocaleString} <span className="bi bi-star-fill"></span></span>
                            <span className="text-secondary fs-6 fw-bold">{product.rating.ratings.toLocaleString} Ratings & {product.rating.reviews} Reviews</span>
                           </div>
                           <div className="fw-bold fs-1"> &#8377; {product.price}</div>

                           <div>
                            <dl>
                                <dt>Brand</dt>
                                <dd>{product.productDetails.Mobile}</dd>    

                                  <dt>Operating-System</dt>
                                <dd>{product.productDetails.Operating_System}</dd>

                                     <dt>RAM & ROM</dt>
                                <dd>{product.productDetails.RAM_Memory}</dd>


                            </dl>
                           </div>


                           <div>
                            <div>About this item</div>
                           </div>
                            
                            <div className="">
                              
                              <ul className="list-unstyled">
                                {product.offers.map((offer,index)=><li className="bi bi-tag-fill text-success" key={index}><span className="text-secondary">{offer}</span></li>)}
                              </ul>

                            </div>

                      </div>
                </div>

            </div>
           )

}