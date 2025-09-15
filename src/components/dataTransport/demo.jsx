import axios from "axios";
import { useEffect, useState } from "react"

export function ChildComponentAddToCart({addToCart}){

    const[items,setItems] = useState([{id:0,title:'',category:'',price:0,description:'',image:'',rating:{rate:0,count:0}}]);


   
    useEffect(()=>{

        axios.get(`https://fakestoreapi.com/products`)
        .then(response=>{
            setItems(response.data);
        })

    },[]);

    function handleAddClick(product){

        addToCart(product); 
        console.log(product)

    }
    return(
        <div className="container-fluid">

              {

                items.map((item,index)=>(
                    <div key={index} className="card-container d-flex flex-row justify-content-center flex-wrap">
                        
                        <div>
                            <img src={item.image} alt="" width="100" height="100"/>
                            <button onClick={()=> handleAddClick(item)} className="btn btn-warning">AddToCart</button>
                        </div>

                    </div>
                ))

              }



                  
        </div>
    )
}


export function ParentCompoenetShowCount(){
    
    const[cartItem] = useState([]);
    const[CartCount,setCartCount] = useState(0);

    function  handleAddClickFromChild(product){

        cartItem.push(product);
       alert(`${product.title} is added successfully`);
       setCartCount(cartItem.length);

    }

    return(
       <div>
         <header className="header d-flex justify-content-between border border-1 p-3 align-items-center">


            <div><h1>Shopping</h1></div>
            <div>
                <button className="bi bi-cart4 btn btn-warning position-relative">
                    <span className="bg-danger badge rounded rounded-circle position-absolute">{CartCount}</span>
                </button>
            </div>


            

        </header>


              <section>
                <ChildComponentAddToCart addToCart={handleAddClickFromChild}/>
              </section>


       </div>
    )
}