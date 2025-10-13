import axios from "axios";
import { createContext, useState,useContext,useEffect, } from "react"
import { SearchContext } from "../home";
import { Card ,Typography,CardMedia,CardContent,CardActions} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";



//   let SearchContext = createContext(null);
export function SearchResult(){


    const { products,isLoading } = useContext(SearchContext);
  

    // useEffect(()=>{

    //     axios.get(`http://127.0.0.1:5231/filterProducts?q=${query}`)
    //         .then(res=>{
    //               console.log("API response:" , result);    
    //             setResult(res.data);
              
    //         })
    // },[query]);
  
    // function openProduct(){
    //     alert("u want opne")

    //     // navigate('');
        
    // }


    return(
        <div className="product-lis ">

            {/* <h1>ProductSearch Results coming here</h1> */}
          <div className="d-flex flex-wrap   p-5 bg">
         {  isLoading ?  (<h1>Loading...</h1>
         
           )
          : products.length===0  ? (
            <span className="">No products found</span>  

         ):     (
            products.map((product,index)=>(

              
               <div key={index} className="mx-2  searching my-2 p-3">
                 <Card className=" border a  border-1" sx={{ maxWidth: 420 }}>
                                      <CardMedia sx={{ height: 200 }} className="inner-banner imgage" loading="lazy" image={product.images[0]} alt="no bird" title="bird-title" />
                                      <CardContent>
                                        <Typography gutterBottom variant="h5" component="div">{product.title}</Typography>
                                        <Typography className="card-text two-line-truncate" variant="body2" sx={{ color: 'text.secondary' }}>
                                              {product.price}
                                        </Typography>
                                      </CardContent>    
                                      <CardActions className="d-flex justify-content-center">
                                          {/* <Button size="small">Share</Button> */}
                                         <button className="btn btn-dark w-100">View</button>
                                      </CardActions>
                                   </Card>
               </div>
                // <h1>{product.title}</h1>
            ))
         )}

               
                
                   
       

        </div>
        </div>
    )
}