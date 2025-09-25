import axios from "axios"
import { useEffect, useState } from "react"
import {  useNavigate, useParams } from "react-router-dom";
import { LoadProduct } from "./demoProducts";

export function DemoHome({handleAddToCart}){

    const[cat,setCat] = useState([]);
    const [products,setProducts] = useState([]);
    const params= useParams();
    const navigate= useNavigate();
    // const[cart,setCart] = useState([]);

   useEffect(()=>{
        axios.get(`https://fakestoreapi.com/products/categories`)
        .then(res=>{
           setCat(res.data);
    });
  
   },[]);

   


  useEffect(()=>{

    if(params.category){
        axios.get(`https://fakestoreapi.com/products/category/${params.category}`)
        .then(res=>{
            setProducts(res.data);
        })
    }
           
  },[params.category]);
  

  function handleCatClick(categoryDetails){

      
    navigate(`/products/${categoryDetails}`);

   }

//    const filteredProducts= products.filter(product=>{
//   return  product.title.toLowerCase().includes(search.toLowerCase())
//    });


    // const filteredProducts = products.filter(product =>
    //     product.title.toLowerCase().includes(searchTerm.toLowerCase())
    // );
 

   

    

    return(
        <div className="container-fluid">
             
             <div className="row">
                 <div className="col-2"> 
                {
                    
                    cat.map((category,index)=>(
                      
                      <div key={index} className="my-3">
                           <button onClick={()=>handleCatClick(category)} className="btn btn-warning w-100 my-1">{category.toUpperCase()}</button>
                      </div>
                    ))
                    
                }

                
                
                     
             </div>


             <div className="col-10">
                <main>
                    <div className="d-flex flex-wrap">
                       {
                        products.map((product,index)=>(
                            <div key={index} className="Card  border border-2">
                                   <div className="card-header my-1">
                                       <img src={product.image} width={250} height={200} alt="" />
                                   </div>
                                      
                                   <div className="card-body w-100">
                                             <p>{product.category}</p>
                                             <p>{product.title}</p>
                                   </div>

                                   <div className="card-footer w-100">
                                         <button  onClick={()=>handleAddToCart(product)} className="btn btn-warning">Add to cart</button>
                                   </div>
                            </div>
                        ))
                       }
                          
                    </div>
                </main>
             </div>
          
          </div>
               
        </div>
    )
}