import axios from "axios";
import { createContext, useState,useContext,useEffect } from "react"


  let SearchContext = createContext(null);
export function SearchResult(){

  
    let ctr = useContext(SearchContext);                                    
    const[products,setProducts] =useState([]);

    useEffect(()=>{

        axios.get(`http://127.0.0.1:5231/products/category/${ctr}`)
        .then(response=>{
               setProducts(response.data);
        })

    },[ctr]);


    return(
        <div>

            <h1>ProductSearch Results coming here</h1>

                    {
                        products.map((item,index)=>

                            <div key={index}>
                                <h4>{item.title}</h4>


                                <p>{item.price}</p>
                            </div>

                        )
                    }
                    


        </div>
    )
}