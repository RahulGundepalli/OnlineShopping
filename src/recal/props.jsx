import axios from "axios"
import { useState } from "react"
import { useEffect } from "react"

export function Parent(){

    const[cart,setCart] = useState([]);
    const[searchString,setSearchString] =useState("");
    const[searchTerm,setSearchTerm] = useState("");
    // function addToCart(product){
    //     setCart( prevCount=> [...prevCount,product]);
           
    // }


    const addToCart = (product)=>{
       

        const isExists= cart.find(item=>item.id===product.id);
        if(!isExists){
             setCart(prevCount => [...prevCount,product]);
        }else{
            alert('this prodiuct is already existed');
        }
    }

    function handlesearchChange(e){
        setSearchString(e.target.value);
    }

    function handleSearchClick(){
         setSearchTerm(searchString);
    }

    return(
        <div className="container-fluid">
                <header className="d-flex p-2 bg-dark text-white justify-content-between">
                  <div>
                      <span>Home</span>
                     <span className="mx-2">About</span>
                    <span>Contact</span>
                  </div>

                 <div className="">
                     <input type="text"  onChange={handlesearchChange} className="form-control"/>
                      <button onClick={handleSearchClick} className="btn btn-warning">search</button>                    
                 </div>

                  <div>
                    <span>Cart</span>
                    <span className="ms-2">{cart.length}</span>
                  </div>
                </header>
                                                                          
                <Child onAddToCart={addToCart} searchTerm={searchString}/>
             
        </div>
    )
}


export function Child({onAddToCart,searchTerm}){

    const[products,setProducts] = useState([]);
    useEffect(()=>{
        axios.get(`https://fakestoreapi.com/products`)
        .then(res=>{
            setProducts(res.data);
        })
    },[])

    const filterdProducts=products.filter(product=>{

       
         if(!searchTerm || searchTerm.trim()===""){
            return true;
         }else{
            return   product.title.toLowerCase().includes(searchTerm.toLowerCase());
         }
    }
)
    return(
        <div>
             <section>
                    {
                        filterdProducts.map((product,index)=>(
                            <div key={index} className="">
                                   <div className="card">
                                       <div className="card-header">
                                              <img src={product.image} width={200} height={150} alt="" />
                                       </div>
                                       <div className="card-body">
                                          <p>{product.title}</p>
                                       </div>
                                       <div className="card-footer"><button className="btn btn-warning" onClick={()=>onAddToCart(product)}>Add To Cart</button></div>
                                   </div>
                            </div>
                          
                        ))
                    }
             </section>
        </div>
    )
}
