import { useState } from "react";
import "../data-binding/data-binding.css";

export function DataBinding(){

    // const [stock] = useState();

    const [categories] = useState(["Rahul","Raju","Ravi"]);


    return(
        <>
            <h3>categories</h3>
        <ol>
        {categories.map(function(category) {
          return <li key={category}>{category}</li>;




        })}
      </ol>

   

       <select>
           <h3>Select One</h3>

           <nav>
                {

                    categories.map(function(category){
                        return <option key={category}>{category}</option>
                    })
                }

            </nav>
       </select>





        </>
    )
}