import axios from "axios"
import { HomeComponent } from "./home";
import React, { useEffect, useState,useRef } from "react";
import {Card,CardActions,CardContent, CardMedia,  Button, Typography} from "@mui/material";
import bird from '../shopping-project/images/bird-1.jpeg'
import {  useNavigate } from "react-router-dom";
import { FooterComponent } from "./footer";
import { useCookies } from "react-cookie";
import { useAuthCheck } from "./mens-fashion-category/useAuthCheck";


// const FooterComponent = React.lazy(() => import("./footer").then(module=>({default:module.FooterComponent})))

function formatTime(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  const hh = String(h).padStart(2, '0');
  const mm = String(m).padStart(2, '0');
  const ss = String(s).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

export function SectionComponent({ addToCart }) {

    const [products, setProducts] = useState([{ id: '', title: '', category: '', image: '' ,rating:{rate:0}}]);
    const[newproduct,setNewProduct] = useState([{category_id:0,category_Name:'',discription:'',image:''}]);
    const[homelayout,setHomelayout] = useState([{productId:'',image:'',name:''}]);
    const[timeleft,setTimeLeft] = useState(0);
    const intervalRef = useRef(null);
    const [cookies] = useCookies(['userName']);

    const {checkAuthAndProceed } = useAuthCheck();

    const navigate = useNavigate();



    



    function getNewProducts(){
        axios.get(`http://127.0.0.1:5231/get-products`)
        .then(response=>{
            setNewProduct(response.data);
            console.log(response.data);
            // console.log(newproduct.category_Name);   
            
        })
    }


    function getHomeLayout(){
        axios.get(`http://127.0.0.1:5231/get-home-page-layout`)
        .then(response=>{
           setHomelayout(response.data);
           console.log(homelayout);
        })
    }


    useEffect(() => {
        axios.get(`https://fakestoreapi.com/products/`)
            .then(response => {
                setProducts(response.data);
            })
            
              getNewProducts();
              getHomeLayout();
            //   SettOffer();
           
            const initial = 1800;
            setTimeLeft(initial);

    //    intervalRef.current = setInterval(()=>{
    //     setTimeLeft(prev=>{
    //         if(prev<=1){
    //             clearInterval(intervalRef.current);
    //             return 0;

    //         }
    //         else{
    //             return prev-1;
    //         }
    //     })
    //    },1000) ;
       
       
    //    return ()=>{
    //     if( intervalRef.current) clearInterval(intervalRef.current);
    //    }


    const intervalid = setInterval(()=>{

        setTimeLeft(prev=>{
            if(prev<=1){
                clearInterval(intervalid);
                return 0;
            }
           return prev-1;
        });
      
    },1000)

  return ()=> clearInterval(intervalid)

    }, []);




    // function SettOffer(){

    //     const now = new Date();
    //     const today= new Date(now.setHours(1,1,0,0));


    //     setTimeout(()=>{
    //          startCountDown();
    //     },today-Date.now());

    // } 

    //   const startCountDown= function(){
    //         let  timeRemaining = 300;
    //     const intervel=setInterval(()=>{

    //         if(timeRemaining<=0){
    //             setTimeLeft(0);
    //             clearInterval(intervel);
    //         }else{
    //             setTimeLeft(timeRemaining);
    //             timeRemaining--;
    //         }
                   

    //     },1000);
    //   }


    function handleAddToCart(pro) {

         if (!checkAuthAndProceed()) return;


        console.log(pro)
        alert("Cart added Succesfully");
        addToCart(pro);
    }


    function handleShowClick(categoryName){

            
            const productCategoryName = categoryName.toLowerCase();
            console.log(productCategoryName);
            
            //  alert("are u shore");
        
            navigate(productCategoryName);

           

    }



    return (
        <div className=" p-3">


                     <div className="border  border-1">
              <div className="row p-5 bg-light categories">
                  {
                    newproduct.map((item,index)=>(
                        <div key={item.category_id} className="col-4">
                               <div className="">
                                   <Card  sx={{ maxWidth: 345 }} className="cardd">
                                      <CardMedia sx={{ height: 200 }} className="inner-banner imgage" loading="lazy" image={item.image} alt="no bird" title="bird-title" />
                                      <CardContent>
                                        <Typography gutterBottom variant="h5" component="div">{item.category_Name}</Typography>
                                        <Typography className="card-text two-line-truncate" variant="body2" sx={{ color: 'text.secondary' }}>
                                              {item.discription}
                                        </Typography>
                                      </CardContent>
                                      <CardActions className="d-flex justify-content-center">
                                          {/* <Button size="small">Share</Button> */}
                                         <button className="btn btn-dark w-100" onClick={()=> handleShowClick(item.category_Name)}>show</button>
                                      </CardActions>
                                   </Card>  
                               </div>
                        </div>
                    ))
                  }



          

             </div>
             </div>

             {/* ======================================================================= */}





                <div>
                
                </div>

        








            {/* ============================================================= */}

            <div className="d-flex justify-content-between featuredProduct fs-6">
                <div className="fs-1 font-monospace">Featured Products</div>
                <div className="d-flex">
                    <div><button className="btn btn-outline-danger">BEST SELLERS</button></div>
                    <div className="mx-4"><button className="btn btn-outline-primary">NEW ARRIVALS</button></div>
                </div>
            </div>
            <div className="card-container hhh w-100 p-5">
                {
                    products.map((item, index) => (
                        <div key={item.id} className="card c" style={{ width: '400px' }} >
                            {/* <div className="text-center p-3 effect">
                              
                            </div> */}
                            <div className="card-header text-center p-3">
                                 <img src={item.image} alt="item.id" loading="lazy" className="text-center" width={"200px"} height={'150px'} />

                               
                            </div>
                            <div className="card-body ">

                                 <div className="d-flex justify-content-between">

                                 <div>
                                    
                                    <b>
                                         <span>&#8377;</span>
                                        {item.price}</b></div>
                                <div> 
                                     <b>{item.rating.rate}</b>
                                    <span className="bi bi-star-fill text-success mx-1"></span>
                                </div>
                                
                               </div>



                                <div className="d-flex justify-content-between">
 <p className="card-title text-truncate text-center" style={{ height: '80px' }}>{item.title}</p>
                               
                                </div>
                                



                             
                              
                               
                            </div>

                            <div className="card-footer">
                            </div>
                            <button onClick={() => handleAddToCart(item)} className="btn btn-warning w-100 p-2">
                                Add to Cart <span className="bi ms-1 bi-cart4"></span>
                            </button>
                        </div>
                    ))
                }
            </div>


                  <article className="border bg-light p-2 offer">
                        <div>
                            <div>
                                 <h1 className="text-center p-2 text-decoration-underline">DASARA OFFER SALES</h1>
                                 <marquee className="bg-black text-white">Dasara special </marquee>
                            </div>
                            <div className="d-flex justify-content-evenly p-3">
                                <div>product details</div>
                                <div><h3>OFFER ENDS-{formatTime(timeleft)}</h3></div>
                            </div>
                        </div>
                 </article>









            <div>
                <div className="d-flex justify-content-between p-4">
                    <div>Blog Posts & News</div>
                    <div>VIEW ALL</div>
                </div>
            </div>
            

                 
                


        
                      
 <div className="bg-secondary banners p-5 w-100 desin">
 <div className="container">
  <div className="row gx-3">
   
    {
    homelayout[0] && (
      <div className="col-6 mb-4">
        <div className="inner-banner">
          <img src={homelayout[0].image}  style={{height:'500px',width:'550px',objectFit:'cover'}}  alt={homelayout[0].name} />
          {/* <button className="">{homelayout[0].name}</button> */}
        </div>
      </div>
    )
    }
  <div className="col-lg-4">
      {
      homelayout.slice(1,3).map((item, idx) => (
        <div key={idx} className="mb-4 inner-banner">
          <img src={item.image} className="" style={{height:'240px',width:'500px',objectFit:'cover'}} alt={item.name} />
          
        </div>
      ))
      
      }
    </div>
  </div>
</div>

 

             </div>


                 {/* <ErrorBoundary FallbackComponent={ErrorFallback} onReset={()=>{}}>
                       <Suspense fallback={<div><h1>Loading...</h1></div>}>
                           <FooterComponent/>
                        </Suspense> 
                 </ErrorBoundary> */}

       
          <FooterComponent></FooterComponent>
          
        </div>
    )
}





