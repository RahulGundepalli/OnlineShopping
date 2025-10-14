    import axios from "axios";
    import { createContext, useEffect, useState } from "react"
    import { HomeComponent } from "./home";
    import './style.css';
    import { useNavigate } from "react-router-dom";
    import { MenFashionCloths } from "./mens-fashion-category/men-fashion-cloths";
    import { MenFashionTshirts } from "./mens-fashion-category/men-fashion-tshirts";
    import { FooterComponent } from "./footer";
    import { Card,CardActions,CardContent,CardMedia,Typography} from "@mui/material";


    export function MenFashionJeans({cartCount,cartItems,addToCart}){


        const SearchContext = createContext(null);
        const navigate = useNavigate();
        const[menfashion,setMenFashion] = useState([{ productId: '', CategoryTitle: '', categoryName: '', brand: '',price:'',rating:'', CategoryImage:'',CategoryDescription:''}]);

        const[zeans,setZean] = useState([{ productId: '', CategoryTitle: '', categoryName: '', brand: '',price:'',rating:'', CategoryImage:'',CategoryDescription:''}]);

        function menfashionZeandsProduct(){

            axios.get(`http://127.0.0.1:5231/get-menfashion-jeans-product-view`)
            .then(response=>{

                setZean(response.data);
            })
        }

        // function ShowProductClick(zean){
        //     console.log(zean);
        //    navigate(`/product/${zean.categoryName.toLowerCase()}/${zean.productId}`);

        


        // }



        function ShowProductClick(zean) {
  let category = zean.categoryName.toLowerCase();

  // fix spelling
  if (category === "jeens") category = "zeans";
  if (category === "cloths") category = "cloths";

  navigate(`/product/${category}/${zean.productId}`);
}



        useEffect(()=>{
            axios.get(`http://127.0.0.1:5231z/get-menfashion-jeans`)
            .then(response=>{
                setMenFashion(response.data);
                console.log(menfashion);    
            });

            menfashionZeandsProduct();
        },[])   


    function handleProductCategoryClick(categoryName) {
    const lower = categoryName;
    console.log(lower);

    if(lower==="Cloths"){
        // setPro(<MenFashionCloths/>);
        navigate('/men-fashioonCloth');
    }
    

    else if(lower==="t-shirts"){
        // setPro(<MenFashionTshirts/>);
        navigate('/men-fashionTshirts');

    }

    else {
        // setPro("404 error")
        // navigate(`/zeans/${zean.productId}`);
        // alert('404 error');
    }


    


    
            
            







    }
        return(
            <div className="">

                <div>
                    <HomeComponent cartCount={cartCount} cartItems={cartItems}></HomeComponent>
                
                </div>
                    <h1>Men Fashion</h1>

                    
        
                    

                    <div className="d-flex justify-content-around menn p-3 bg-dark" >
                        {
                            menfashion.map((item,index)=>(

                                <div className="" key={index}>
                                        <nav className="border" >
                                            <div className="btn">
                                                <button onClick={()=> handleProductCategoryClick(item.categoryName)}  className="border chair btn btn-dark"><b>{item.categoryName}</b></button>
                                            </div>
                                        </nav>      
                                </div>
                            ))
                        }


                        
                    </div>

                        
                        <div className="d-flex p-3  zean-container justify-content-between">
                            {

                            zeans.map((zean,count)=>(
                           

                                <div  key={count} className="d-flex zean">
                                     <Card className="Card"sx={{ maxWidth: 345 }}>
                                      <CardMedia sx={{ height: 300 }} className="inner-banner CardMedia" loading="lazy" image={zean.CategoryImage} alt="no bird" title="bird-title" />
                                      <CardContent>
                                        <Typography gutterBottom variant="h5" component="div">{zean.CategoryTitle}</Typography>
                                        <Typography className="card-text two-line-truncate" variant="body2" sx={{ color: 'text.secondary' }}>
                                              {zean.CategoryDescription}
                                        </Typography>
                                      </CardContent>
                                      <CardActions className="d-flex justify-content-center">
                                          
                                         <button className="btn btn-dark w-100" onClick={()=> ShowProductClick(zean)}>show</button>
                                      </CardActions>
                                   </Card>
                                </div>
                            ))

                            }
                        </div>
                    

                    
                    <div className="my-5">
                        <FooterComponent />
                    </div>


            </div>
        )
    }