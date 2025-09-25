import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react"

let SearchContext = createContext(null);
export function MainComponentt({addToCart}){

    let search = useContext(SearchContext);                                    
    const[products,setProducts] =useState([{id:0,title:'',category:'',price:0,description:'',image:'',rating:{rate:0,count:0}}]);

    useEffect(()=>{

        axios.get(`https://fakestoreapi.com/products/category/${search}`)
        .then(response=>{
            setProducts(response.data);
        })

    },[search]);

    function handleAddClick(product){
        console.log(product)
        addToCart(product);

    }
    
    return(
        <div>
            <div className="h4">Search Result</div>
    
            <main className="d-flex flex-wrap overflow-auto p-4">  
                {
                    products.map(product=>
                        <div className="card" key={product.id} style={{width:'200px'}}>
                          <div className="">
                              <img className="card-img-top" height="120" src={product.image} alt=""style={{width:'200px'}} />

                          </div>
                            <div className="card-header overflow-auto" style={{height:'110px'}}>
                                 {product.title}
                            </div>

                            <div className="card-body">
                              {product.price}
                            </div>

                            <div className="card-footer"> 
                                 <button onClick={() => handleAddClick(product)} className="bi bi-cart3 btn btn-warning w-100">Add to cart</button>
                            </div>

                        </div>
                    )
                }

            </main>
        </div>
    )
}





// parent
export function ProductSearchComponentt(){

const[searchString,setSearchString] =useState('');
const[contextValue,setContextvalue] = useState("jewelery");
const [CartItems] = useState([]);
const[CartCount,setCartCount] = useState(0);


    function handleSearchChange(e){
       setSearchString(e.target.value);        
    }

    
    function handleSearchClick(){

        setContextvalue(searchString);
        // console.log(searchString);

    }

    
    function handleAddClickFromChild(product){

        // console.log(product)

        CartItems.push(product);
        alert(`${product.title} is added successfully`);
        console.log(`CartItems Count ${CartItems.length}`);
        setCartCount(CartItems.length)
        
    }

    return(
        <div className="container-fluid">

          <header className="d-flex border border-1 mt-2 justify-content-between p-3 align-item-center">
           
            <div>
                  <span className="fs-4">Shopping.</span>
            </div>
        
           <div>
             <div className="input-group">
                
                <input type="text" placeholder="Select product" onChange={handleSearchChange} style={{width:'400px'}}/>
                <button className="bi bi-search btn btn-warning" onClick={handleSearchClick}></button>

            </div>
           </div>
                                             
            <div>
                <button className="bi bi-cart btn btn-warning position-relative">
                    <span className="bg-danger badge rounded rounded-circle position-absolute">{CartCount}</span>
                </button>
            </div>

        

          </header>

          <section>
            
              <SearchContext.Provider value={contextValue}>
                  <MainComponentt addToCart={handleAddClickFromChild}/>                
              </SearchContext.Provider>

          </section>
                 
           
        </div>
    )
}







