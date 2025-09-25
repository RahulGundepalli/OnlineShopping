import { useState } from "react"

export function DemoHeader({cartCount}){

  // const[search,setSearch] = useState();

  // function handleSearchChange(e){
  //    setSearchTerm(e.target.value);

  // }

    return(
        <div>
             <div className="d-flex justify-content-between text-center bg-dark text-white p-2 ">
              <div>
                  <h1>flipcart</h1>
                </div>
              <div><input type="text"/> 
              <button>Search</button></div>
              <div>
                <button>Cart</button>
                <button>{cartCount}</button>

              </div>
           </div>
        </div>
    )
}