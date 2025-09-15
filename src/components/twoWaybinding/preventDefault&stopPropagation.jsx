import { useState } from "react";
export function Binding(){

    function handleNavClick(){
        alert("nav bar clicked")

    }

    function handleSearchClick(e){
         e.stopPropagation();
        alert("search clicked");

    }

    function submitClick(e){
          e.preventDefault(); 
             
    }

    return(
        <div className="container-fluid">
           <h1 style={{color:`red`}}>Events</h1>
           <nav className="border border-3 p-4" onClick={handleNavClick}>
            <h3 >Shopping.</h3>
            <button onClick={handleSearchClick} className="bi bi-search"></button>
           </nav>

              <form onSubmit={submitClick}> 
                <dl>
                    <dt>Name</dt>
                    <dd><input type="text" name="Name" /></dd>
                </dl>
 <button>Submit</button>

              </form>


        </div>
    )
}