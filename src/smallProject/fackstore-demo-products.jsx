import axios from "axios";
import { useEffect, useState } from "react"
import { Link, Outlet, useParams } from "react-router-dom"
export function FakestoreProducts(){

    const[products,setProducts]= useState([{id:0,title:'',price:0,category:'',description:'',image:'',rating:{rate:0,count:0}}])
   
    let params = useParams();

    useEffect(()=>{

        axios.get(`https://fakestoreapi.com/products/category/${params.category}`)
        .then(response=>{
            setProducts(response.data);
        })

    },[])

    return(
        <div className="container-fluid">
 
           <h4 className="my-4">{params.category.toUpperCase()} PRODUCTS</h4>

          <section className="row">

             <nav className="col-2 overflow-auto"style={{height:'300px'}}>
            {
                products.map((products,index)=>(
                    <div key={index} className="card p-1 m-1" style={{width:'100px'}}>
                        <Link to={`details/${products.id}`}><img  src={products.image} className="card-img-top" height="70" alt="" /></Link>
                       
                       
                    </div>
                 ) )
            }
           </nav>

           <main className="col-10">

            <Outlet/>

           </main>




          </section>
           <Link to="/">Go back to Home</Link>
        </div>
    )
}