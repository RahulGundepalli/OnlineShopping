import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export function   FakestoreDetails(){

    const[products,setProducts] =useState({id:0,title:'',price:0,category:'',description:'',image:'',rating:{rate:0,count:0}})
    let params = useParams();

    useEffect(()=>{
        axios.get(`https://fakestoreapi.com/products/${params.id}`)
        .then(response=>{
            setProducts(response.data);
        },[params.id])
    })

    return(
        <div className="container-fluid" style={{marginLeft:'300px'}}>

          <h4>Details</h4>

          <dl>
            <img src={products.image} alt="" width="200px" height="200px" className="border border-1" />
            <dt>Title</dt>
            <dd>{products.title}</dd>
            <dt>Price</dt>
            <dd>{products.price}</dd>
            <dt>Rating</dt>
            <dd>{products.rating.rate}<span className="bi bi-star-fill text-success"></span></dd>
          </dl>

    
        </div>
    )
}