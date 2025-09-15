import { useEffect, useState } from "react"

export function AjaxDemo(){

    const [product,setProduct] = useState({

        title:"",
        price:0,
        rating:{rate:0,rating:0,reviews:0},
        image:'',
        offers:[]


    })

    function GetProduct(){
        const http = new XMLHttpRequest();
        http.open("GET","product.json",true);
        http.send();

        http.onreadystatechange=function(){
            if(http.readyState===4){
                setProduct(JSON.parse(http.responseText));
                // console.log(http.responseText);
            }
        }
    }

    useEffect(()=>{

        GetProduct();
    },[])
          
    return(

        <div className="container-fluid">
            <div className="row">
    
               <div className="col-3">
  {product.image && (
    <img src={product.image} width="300px" alt="Product" />
  )}
</div>


                <div className="col-9">
                     
                    <div className="">{product.title}</div>
                    <div className="">
                        <span>{product.rating.rate}</span>
                        <span>{product.rating.reviews.toLocaleString()}ratings & {product.rating.reviews}</span>
                        <div className="">
                               {product.price.toLocaleString("en-in")}
                        </div>
                          <div className="mt-3">
                            <ul>
                                {
                                     product.offers.map((offer,i)=><li className="bi bi-tag-fill text-success my-2" key={i}> <span className="text-secondary">{offer}</span></li>)
                                }
                            </ul>
                          </div>
                    </div>


                </div>
              
            </div>

        </div>
    )
}