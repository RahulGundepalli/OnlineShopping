import { useEffect, useState } from "react";
import { HomeComponent } from "../home";
import axios from "axios";

import { FooterComponent } from "../footer";
import { useNavigate } from "react-router-dom";

export function MenFashionTshirts(){

    const[tshirts,setTshirts] = useState([{ productId: '', CategoryTitle: '', categoryName: '', brand: '',price:'',rating:'', CategoryImage:'',CategoryDescription:''}]);

    const navigate = useNavigate();

    useEffect(()=>{
        axios.get(`http://127.0.0.1:5231/get-menfashion-Tshirts`)
        .then(response=>{
            setTshirts(response.data);
        })
    })


    function ShowProductClick(item){

        console.log(item);

//          let category = zean.categoryName.toLowerCase();

//   // fix spelling
//   if (category === "jeens") category = "zeans";
//   if (category === "cloths") category = "cloths";

//   navigate(`/product/${category}/${zean.productId}`);


      let category = item.categoryName.toLowerCase();

      if(category==='tshirts') category= 'tshirts';

      navigate(`/product/${category}/${item.productId}`);
        
      
    }


    function handleBack(){
      navigate(`/men-fashion`)
    }

    return(
        <div className="container-fluid">
           
              <div>
                 <HomeComponent></HomeComponent>

                  <h1>Men-fashion T-shirts- <button className="btn btn-warning" onClick={handleBack}>Back</button></h1>

                 <div className="d-flex justify-content-center zean-container">

                     {
                        tshirts.map((item,index)=>(
                          <div className="">
                              <div key={index} className="card p-3">
                                <div className="card-header">
                                      <img src={item.CategoryImage} width={270} height={300} alt="" />
                                </div>
                                <div className="card-body ">
                                      <h5 className="border-bottom ">{item.CategoryTitle}</h5>
                                      <div className="d-flex justify-content-between">

                                        <span className="bi bi-currency-rupee">{item.price}</span>
                                        <span>{item.rating}  <span className="bi bi-star-fill text-success"></span></span>

                                      </div>
                                </div>

                                <div className="card-footer text-center ">
                                     <button className="btn btn-warning w-100" onClick={()=>ShowProductClick(item)} >Show</button>
                                </div>

                            </div>
                          </div>
                        ))
                     }

                 </div>



             </div>

             <FooterComponent/>
        </div>
    )
}