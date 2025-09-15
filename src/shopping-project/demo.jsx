



import { useState } from "react";
import img from "../shopping-project/images/background-1.jpg";
import img2 from "../shopping-project/images/background-2.jpg";
import img3 from "../shopping-project/images/header-image.webp";
// import img3 from "../shopping-project/images/1000_F_294361862_XnKG1pPl4SwFRQ0AX6zgOEGCtFKe2s0Q.webp";

import { useNavigate } from "react-router-dom";
import { NavBarComponent } from "./navbarComponent";


export function CaroselDemo(){


     const [age, selectAge] = useState('')
    const navigate = useNavigate();



    

    function handleLoginClick(){
        navigate('/login-page')
    }




    
    return(

        <div className="container-fluid">
{/*  */}



               




            {/* <NavBarComponent/> */}

           
            {/* ------------------------ */}




          {/* <div className="carousel slide" id="banners" data-bs-theme="dark" data-bs-ride="carousel">
            <div className="carousel-inner">
                
                <div className="carousel-item active one" data-bs-interval="5000">
                      
                    <img src={img}  alt=""  className="one " ></img>
                      
                      <div className="carousel-caption text-white"style={{marginLeft:"0px",marginTop:'10px'}}>
                               
  </div>
                 
                </div>
                <div className="carousel-item" data-bs-interval="5000">
                    <img src={img2} alt="" className="one d-block" />
                       <div className="carousel-caption text-white"style={{marginLeft:"0px",marginTop:'10px'}}>
                                <h1>Hello</h1>
  </div>
                    
                </div>
                <div className="carousel-item" data-bs-interval="5000">
                    <img src={img3} alt=""  className="one d-block" />
                       <div className="carousel-caption text-white"style={{marginLeft:"0px",marginTop:'10px'}}>
                                <h1>Hello</h1>
  </div>
                </div>
                

            </div>


               <button data-bs-target="#banners" data-bs-slide="prev" className="carousel-control-prev">
                <span className="carousel-control-prev-icon"></span>
               </button>
               <button data-bs-target="#banners" data-bs-slide="next" className="carousel-control-next">
                <span className="carousel-control-next-icon"></span>
               </button>


               <div className="carousel-indicators">

                <button className="active" data-bs-target="#banners" data-bs-slide-to="0"></button>
                <button  data-bs-target="#banners"  data-bs-slide-to="1"></button>
                <button  data-bs-target="#banners"  data-bs-slide-to="2"></button>
              
               </div>

          </div> */}




        </div>
      
    )
}


