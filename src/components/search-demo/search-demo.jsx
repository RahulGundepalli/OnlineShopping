import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react"


let SearchContext = createContext(null);
export function MainComponent(){

    let search = useContext(SearchContext);                                    
    const[products,setProducts] =useState([{id:0,title:'',category:'',price:0,description:'',image:'',rating:{rate:0,count:0}}]);

    useEffect(()=>{

        axios.get(`https://fakestoreapi.com/products/category/${search}`)
        .then(response=>{
            setProducts(response.data);
        })

    },[search]);
    
    return(
        <div>
            <div className="h4">Search Result</div>
            {/* //d-flex flex-wrap */}
            <main className="row g-1">  
                {
                    products.map(product=>
                        <div className="card col" key={product.id}>
                          <div className="">
                              <img className="card-img-top" height="120" src={product.image} alt=""style={{width:'200px'}} />

                          </div>
                            <div className="card-header col">
                                 {product.title}
                            </div>

                            <div className="card-body col">
                              {product.price}
                            </div>

                        </div>
                    )
                }

            </main>
        </div>
    )
}






export function ProductSearchComponent(){



const[searchString,setSearchString] =useState('');
const[contextValue,setContextvalue] = useState("jewelery");
    function handleSearchChange(e){
       setSearchString(e.target.value);        
    }

    function handleSearchClick(){
        setContextvalue(searchString);
        console.log(searchString);
    }

    return(
        <div className="container-fluid">
                        
          <header>
             <div className="border border-1 d-flex justify-content-center p-3 input-group">
                   <input type="text" placeholder="Search product..." className="w-50" onChange={handleSearchChange} />
                  <button className="bi bi-search btn btn-warning" onClick={handleSearchClick}></button>                  
           </div>
          </header>

          <section>
              <SearchContext.Provider value={contextValue}>
                  <MainComponent/>                
              </SearchContext.Provider>
          </section>
                 
           
        </div>
    )
}





