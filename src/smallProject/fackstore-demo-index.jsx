import { BrowserRouter, Routes,Route } from "react-router-dom";
import { FakestoreHome } from "../smallProject/fackstore-demo-home";
import { FakestoreProducts } from "./fackstore-demo-products";
import { FakestoreDetails } from "./fackstore-demo-details";


export function FakestoreIndex(){

    return(
        <div className="container-fluid">

           <BrowserRouter>
            <header className="text-center border mt-2 p-2 border-1">
                <h1>Shopping.</h1>
           </header>


           <section>
                <Routes>
                  <Route path="/" element={<FakestoreHome />} />
                    <Route path="products/:category" element={<FakestoreProducts/>}>

                               <Route path="details/:id" element={<FakestoreDetails/>}></Route>  
                    </Route>
                             
                </Routes>
           </section>


           <footer></footer>
           </BrowserRouter>
        </div>
    )
}