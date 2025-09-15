import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { EmiCalculator } from "../components/EMI-caluclator/emiCaluclator";
import { MouseDemo } from "../components/mobiles/mobileEvent";

export function ShoppingIndex(){

    return(
        <div className="container-fluid">

              <BrowserRouter>
              
              <header className="text-center p-2 mt-3 border border-1">
                <h1>Shopping</h1>
                  <nav className="">

                   <button  className="mx-2 btn btn-warning"><Link className="text-decoration-none text-white" to="/">Home</Link></button>
                   <button   className="mx-2 btn btn-danger"> <Link  className="text-decoration-none text-white" to="mobiles">Mobiles</Link></button>
                   <button  className="mx-2 btn btn-success"><Link  className="text-decoration-none text-white" to="women">Women</Link> </button>
                   <button  className="mx-2 btn btn-warning "> <Link  className="text-decoration-none text-white" to="emi">EMI</Link></button>
                   <button  className="mx-2 btn btn-primary"> <Link  className="text-decoration-none text-white" to="mouse">Mouse</Link> </button>
                   
                  
                   
                  </nav>
              </header>


              <section>

               <Routes>

                  <Route path="/" element={<div className="mt-5"><h1>Welcome to Online Shopping Mall.</h1></div>}></Route>
                  <Route path="/mobiles" element={<div className="mt-5"><h2>Mobile page.</h2><p>Redmi| Realme| Samsung</p></div>}></Route>
                  <Route path="/women" element={<div className="mt-5"><h1>Womens page.</h1><p>Women's Fashion | Jwellery</p></div>}></Route>
                  <Route path="/emi" element={<EmiCalculator/>}></Route>
                  <Route path="/mouse" element={<MouseDemo/>}></Route>


               </Routes>

              </section>

              </BrowserRouter>
        </div>
    )
}