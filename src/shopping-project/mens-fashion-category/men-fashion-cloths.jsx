import axios from "axios"
import { useEffect, useState } from "react"
import { HomeComponent } from "../home"
import { useNavigate } from "react-router-dom";
import { FooterComponent } from "../footer";
import '../../shopping-project/style.css';
import { NavBarComponent } from "../navbarComponent";
import { Card,CardActions,CardContent,CardMedia,Typography   } from "@mui/material";

export function MenFashionCloths(){

    const navigate = useNavigate('');
    const[mencloths,setMenCloths] = useState([{ productId: '', CategoryTitle: '', categoryName: '', brand: '',price:'',rating:'', CategoryImage:'',CategoryDescription:''}])

    useEffect(()=>{


        axios.get(`http://127.0.0.1:5231/get-menfashion-cloths`)
        // axios.get(`http://127.0.0.1:5231/get-product-details/${category}/${productId}`)

        .then(response=>{
            setMenCloths(response.data);
        })

    },[]);

    function ShowProductClick(item) {
  navigate(`/product/cloths/${item.productId}`);

}


    return(
        <div className="container-fluid">

              <div>
                <NavBarComponent/>
             </div>

           <h1>Mens Clothing</h1>

<div className="d-flex justify-align-content-center p-3">
    
    {
        mencloths.map((item,index)=>(
            // <div key={index} className="d-flex justify-content-center mx-1 flex-wrap">
            
            // <div className="card">
            //     <div className="card-header text-center">
            //            <img src={item.CategoryImage}  width={250} height={300} alt="img-not-found" />
            //     </div>

            //     <div className="card-body">
            //            <h5 className="line-clamp-2">{item.CategoryTitle}</h5>
            //             <div className="d-flex justify-content-between">
            //                  <span  className="bi bi-currency-rupee">{item.price}</span>
            //                  <span className="bi bi-star-fill text-success">{item.rating}</span>
            //
            //             </div>
            //     </div>
            //     <div className="card-footer">
            //          <button onClick={()=>ShowProductClick(item)} className="btn btn-warning cursor-pointer w-100">Show</button>
            //     </div>
            // </div>
            // </div>


            <div className="d-flex">
                <Card  sx={{ maxWidth: 345 }}>
                                      <CardMedia sx={{ height: 300 }} className="inner-banner" loading="lazy" image={item.CategoryImage} alt="no bird" title="bird-title" />
                                      <CardContent>
                                        <Typography gutterBottom variant="div" component="div"> {item.CategoryDescription}</Typography>
                                        <Typography className="card-text two-line-truncate" variant="body2" sx={{ color: 'text.secondary' }}>
                                             
                                                <div className="d-flex justify-content-between">
                             <span  className="bi bi-currency-rupee">{item.price}</span>
                             <span className="bi bi-star-fill text-success">{item.rating}</span>
            
                         </div>
                                        </Typography>
                                      </CardContent>
                                      <CardActions className="d-flex justify-content-center">
                                          
                                         <button className="btn btn-dark w-100" onClick={()=> ShowProductClick(item)}>SHOW ALL</button>
                                      </CardActions>
                                   </Card>
        </div>
        ))
    }

    </div>        

           <FooterComponent/>
        </div>
    )
}


