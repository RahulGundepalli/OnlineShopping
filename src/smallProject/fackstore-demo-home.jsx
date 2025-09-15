import axios from "axios";
import { useEffect, useState } from "react"
import { Link } from "react-router-dom";

export function FakestoreHome(){

    const[categories,setCategories] = useState([]);

    useEffect(()=>{

        axios.get(`https://fakestoreapi.com/products/categories`)
        .then(response=>{
            setCategories(response.data);
        })

    },[]);

    return(
        <div className="container-fluid">

            <h3>Home page</h3>   

            <div>
                <ul className="list-unstyled">
                    {
                        // categories.map(category=><li key={category}>{category}</li>)

                        categories.map((category,index)=>(
                            <li className="my-4" key={index}><Link className="btn btn-dark w-25" to={`products/${category}`}>{category.toUpperCase()}</Link></li>
                        ))
                    }
                </ul>
                
           </div>         

        </div>
    )
}