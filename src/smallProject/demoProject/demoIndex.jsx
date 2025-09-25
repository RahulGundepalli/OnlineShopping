import axios from "axios"
import { useState } from "react";
import { DemoHeader } from "./demoHeader";
import { BrowserRouter,Routes,Route} from "react-router-dom";
import { DemoHome } from "./demoHome";
import { LoadProduct } from "./demoProducts";
export function DemoIndex(){

    const[catItem,setCatItem] = useState([]);
    const[products,setProducts] =useState([]);
    const[searchTerm,setSearchTerm]= useState("");

    const handleAddToCart = (e)=>{
      
        setCatItem(prevCount=>{
            const exists = prevCount.find((item=>item.id===e.id));

            if(exists){
                  return prevCount;
            }
            else{
                return [...prevCount,e];
            }
        })
      
    }
   

    return(
        <div className="container-fluid">

         <BrowserRouter>
            <header>
               <DemoHeader cartCount={catItem.length}  />
          </header>

         <section>
             <Routes>
                   {/* <Route path="/"  element={<DemoHome searchTerm={searchTerm} setSearchTerm={ setSearchTerm} ></DemoHome>  } />}></Route> */}

                     <Route path="/" element={<DemoHome />   }></Route>

                       <Route path="products/:category" element={<DemoHome  />}>
                         
                         </Route>

             </Routes>
         </section>

       </BrowserRouter> 

        </div>
    )
}