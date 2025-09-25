import { useNavigate } from "react-router-dom";
// import { SectionComponent } from "./sectionComponent";
import '../shopping-project/style.css';
// import { Box, FormControl, InputLabel, MenuItem } from "@mui/material";
import { createContext, useEffect, useState } from "react";
// import Select from "@mui/material/Select";
import img from "../shopping-project/images/background-1.jpg";
import img2 from "../shopping-project/images/background-2.jpg";
import img3 from "../shopping-project/images/header-image.webp";
import { useCookies } from "react-cookie";
import { SearchResult } from "./searchResult/searchresult";
// import { SearchResult } from "./searchResult/searchresult";

export const SearchContext = createContext(null)


export function HomeComponent({ cartCount,cartItems }) {
    const [cookies, setcookie, removeCookie] = useCookies(['userName']);

    const [age, selectAge] = useState('')
    const navigate = useNavigate();
    const[searchString,setsearchString] = useState('');
    const[contextValue,setContextvalue] = useState('jewelery');


    useEffect(()=>{
        if(cookies['userName']===undefined){
            navigate('/');
        }
        else{
            // navigate('/');
        }
    },[])


    const handleChange = (event) => {

        selectAge(event.target.value);

    };

//     function handleSelectClick(){
// // NavBarComponent
        
//     }



    function handleLoginClick(){
        if(cookies["userName"]){
        removeCookie("userName");
        navigate('/');
        // navigate('/login-page')
        }

        else{
            navigate('/login-page');
        }
    }




    function handleSearchChange(e){
              setsearchString(e.target.value);
              console.log(e.target.value);
    }

    function handleSearchClick(){
        // contextValue(search);
        // confirm(e.target.value)
        //   navigate('/search-result');
        setContextvalue(searchString);

    }


    function showCartItems(){

        alert("want to show all cart items list");
        navigate('/cart-item-list',{ state: { cartItems } });

    }

    return (

        <header>
 <div className="d-flex justify-content-between navs p-3 container-fluid ">
                    <div>
                        <div>
                            <select className="ms-1 my-custom-select vendor"    >
                                <option className="" >HOME</option>
                                <option className="">Classic</option>
                                <option className="">Carousel</option>
                            </select>

                            <select className="ms-1 my-custom-select vendor">
                                <option className="">PAGES</option>
                                <option className="">Classic</option>
                                <option className="">Carousel</option>
                            </select>


                            <select className="ms-1 my-custom-select vendor">
                                <option className="">DOCS</option>
                                <option className="">Classic</option>
                                <option className="">Carousel</option>
                            </select>


                          
                           
                          
                        </div>




                    </div>

                    <div className="text-light fs-4 head vendor align-items-center" style={{ letterSpacing: '2px' }}>
                        <h3>VENDOR</h3>
                    </div>

                        <div className="d-flex justify-content-center align-items-center ">
                              <div className="input-group">
                                 <input type="text" placeholder="Search..." onChange={handleSearchChange} className="form-control" />
                                 <button className="btn-group" onClick={handleSearchClick}>Search</button>
                              </div>
                        </div>
                    <div>
                        <div className="d-flex text-white align-items-center">
{/*                            
                           
                  
                     {/* -------------------       */}
                          

                           {
                            cookies['userName'] &&   <span className="me-2">Welcome, {cookies['userName']}</span>

                           }
                             <button className="ms-3 btn text-light" onClick={handleLoginClick}>
                                {cookies['userName'] ? "SignOut" : "SignIn"}
                             </button>


    {/* ------------------------------ */}
                           
                           
                            {/* <div className="bi ms-3 bi-search"></div> */}
                            <div className=" ms-3 d-flex" style={{ fontSize: '12px' }}>
                                <div className="border border-1 p-1 text-center" style={{ width: '50px' }}>CART</div>
                                <button onClick={showCartItems} className="border  border-1 p-1 p" >
                                     
                                    {cartCount}
                                </button>
                               
                            </div>
                        </div>

                    </div>


                  
                </div>

            



    <div className="carousel slide" id="banners" data-bs-theme="dark" data-bs-ride="carousel">
                <div className="carousel-inner">
                    
                    <div className="carousel-item active one" data-bs-interval="5000">
                        
                        <img src={img}  alt=""  className="one " ></img>
                        
                        <div className="carousel-caption text-white"style={{marginLeft:"0px",marginTop:'10px'}}>
                                
    </div>
                    
                    </div>
                    <div className="carousel-item" data-bs-interval="5000">
                        <img src={img2} alt="" className="one d-block" />
                        <div className="carousel-caption text-white"style={{marginLeft:"0px",marginTop:'10px'}}>
                                   <div className="d-flex justify-content-between">
                                        <h1>Home Page</h1>
                                   </div>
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

            </div>





           

            <div>

                {/* <SearchContext.Provider value={contextValue}>
                                 <MainComponent/>                
                             </SearchContext.Provider> */}

                 <SearchContext.Provider value ={contextValue}>
                    <SearchResult/>
                 </SearchContext.Provider>
                
                
            </div>

        </header>
    )


}
