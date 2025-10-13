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
import axios from "axios";
// import { SearchResult } from "./searchResult/searchresult";

export const SearchContext = createContext(null)


export function HomeComponent({ cartCount,cartItems }) {
    const [cookies, setcookie, removeCookie] = useCookies(['userName']);

    const [age, selectAge] = useState('')
    const navigate = useNavigate();
    const[searchString,setsearchString] = useState('');
    // const[contextValue,setContextvalue] = useState('jewelery');
    
    
    const[searching,setSeraching] = useState("");
    const[searchproduct,setSearchProduct] = useState([]);
    const[theme,setTheme]=useState("");

    const [isLoading, setIsLoading] = useState(false);



    useEffect(()=>{
        // if(cookies['userName']===undefined){
        //     navigate('/');
        // }
        // else{
        //     // navigate('/');
        // }
    },[])


    // const handleChange = (event) => {

    //     selectAge(event.target.value);

    // };

const contextValue = {
    products: searchproduct,
    setSearchProduct
  };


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




    // function handleSearchChange(e){
    //           setsearchString(e.target.value);
    //           console.log(e.target.value);
    // }

    function handleSearchClick(){
        // // contextValue(search);
        // // confirm(e.target.value);
        // //   navigate('/search-result');
        // setContextvalue(searchString);
        // if(searchString.trim()!==""){
        //      navigate(`/search/${searching}`);
        // }

         if(!searching.trim()) return;

         setIsLoading(true);
         setSearchProduct([]);
        
       
        const contextValue = {
    products: searchproduct,
    setSearchProduct,
   isLoading: isLoading,
   setIsLoading:setIsLoading
  
};

       setTimeout(()=>{

         axios.get(`http://127.0.0.1:5231/filterProducts?q=${searching}`)

        .then(response=>{
    
                
                     
                    
                            setSearchProduct(response.data);
                            setIsLoading(false);
                  


            console.log(searchproduct)
        }).catch(err =>{
            console.error(err);
            setIsLoading(false);
            
        })

       },2000);


    }


    function showCartItems(){

        alert("want to show all cart items list");
        navigate('/cart-item-list',{ state: { cartItems } });

    }

    function handleSelectChange(e){
        
        //   console.log(e.target.value);
        const val = e.target.value;
         document.body.classList.remove("theme-black", "theme-white");

           if(val==="Black"){

           
               document.body.classList.add("theme-black");
                     setTheme("black")
            //    document.getElementsByClassName.add
            // console.log(val);
           }

           else if(val==="White"){
              document.body.classList.add("theme-white");
           
            // console.log(val);
             setTheme("white");
           }

           else{
            setTheme("")
           }
    }


    return (

        <header>
 <div className="d-flex justify-content-between w-100 navs p-3  ">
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


                            <select className="ms-1 my-custom-select vendor" onChange={handleSelectChange}>
                                <option className="">THEME</option>
                                <option className="">Black</option>
                                <option className="">White</option>
                            </select>


                          
                           
                          
                        </div>


                        {/* <h2 className="text-white">OnlineShopping.</h2> */}




                    </div>

                    <div className="text-light fs-4 head vendor align-items-center" style={{ letterSpacing: '2px' }}>
                        <h3>VENDOR</h3>
                    </div>

                        <div className="d-flex justify-content-center  align-items-center ">
                              <div className="input-group jack">
                                 <input type="text" value={searching} placeholder="Search..." onChange={e => setSeraching(e.target.value) } className="form-control ask" />
                                 <button className="btn-group btn ask btn-warning" onClick={handleSearchClick}>Search</button>
                              </div>
                        </div>
                    <div>
                        <div className="d-flex text-white user align-items-center">
{/*                            
                           
                  
                     {/* -------------------       */}
                          

                           {
                            cookies['userName'] &&   <span className="me-2">Welcome, {cookies['userName']}</span>

                           }
                             <button className="ms-1 btn text-light" onClick={handleLoginClick}>
                                {cookies['userName'] ? "SignOut" : "SignIn"}
                             </button>


    {/* ------------------------------ */}
                           
                           
                            {/* <div className="bi ms-3 bi-search"></div> */}
                            <div className="d-flex count" style={{ fontSize: '12px' }}>
                                <div className="border border-1 p-1 text-center" style={{ width: '50px',marginRight:'' }}>CART</div>
                                <button onClick={showCartItems} className="border border-1 p-1 p" >
                                     
                                    {cartCount}
                                </button>
                               
                            </div>
                        </div>

                    </div>


                  
                </div>

            



    <div className="carousel slidebar slide" id="banners" data-bs-theme="dark" data-bs-ride="carousel">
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
                    
                  
                    <SearchResult />

                    
                 </SearchContext.Provider>
                
                
            </div>

        </header>
    )


}
