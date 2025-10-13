import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { FooterComponent } from "../footer";
import '../../shopping-project/style.css'
// import { NavBarComponent } from "../navbarComponent";
import { HomeComponent } from "../home";
import { useCookies } from "react-cookie";
import { useAuthCheck } from "./useAuthCheck";


export function ShowProduct({addToCart,cartItems,cartCount}){
    console.log("addToCart prop:", addToCart);

    const[productdetails,setProductDetails] = useState({ productId: '', images:[], CategoryTitle: '', categoryName: '', brand: '',price:'',rating:'', CategoryImage:'',CategoryDescription:''})
  
   const[prevSrc,setPrevSrc] = useState('/images/cloth-1.jpg');

const { category, productId } = useParams();
const navigate = useNavigate();
const[cookies] = useCookies(['userName']);
const{checkAuthAndProceed} = useAuthCheck();

useEffect(() => {
  if (!category || !productId) return;

  axios.get(`http://127.0.0.1:5231/get-product-details/${category}/${productId}`)
    .then(response => {
      setProductDetails(response.data);
    })
    .catch(error => {
      console.error("Error fetching product details:", error);
    });
}, [category, productId]);


  function handleMouseOver(){
    
  }



  function handleAddToCart(pro) {

     if(!checkAuthAndProceed()) return; 
        
        console.log(pro)
        alert("Cart added Succesfully");
          const cartProduct = {
            id: pro.productId,
            title: pro.CategoryTitle,
            price: pro.price,
            image: pro.CategoryImage,
            category: pro.categoryName,
            rating: pro.rating,
            // Add any other properties your cart expects
        };
        addToCart(cartProduct);
    }


    function handleGoback(img){
      navigate(`/men-fashion`)
      //  var category= img.CategoryTitle.toLowerCase()==="men-fashioonCloth"

      // if(category){
      //    navigate(`/${category}`);
      // }
      // else{
      //   return error;
      // }
    }


    return(
        <div className="">


                   {/* <NavBarComponent></NavBarComponent> */}

                   <HomeComponent cartCount={cartCount}  cartItems={cartItems} />


               {/*----------------  */}

               <h1>Showing Products - <button className="btn btn-warning" onClick={()=> handleGoback(productdetails)}>back</button> </h1>

 <div className="p-2 layout-design-1" >
     
      <div className="row">
   
          <div className="col-6">
            <div className="row">
              <div className="col-2">
                {productdetails.images && productdetails.images.length > 0 ? (
                    productdetails.images.map((img, idx) => (
                      <img onMouseOver={handleMouseOver} className="border  border-2 p-1 text-center"  key={idx} src={img.url} alt={`product-img-${idx}`}  width={100} height={100} style={{ margin: '5px' }}/>
                    ))
                ) : (
                          <p>No additional images found.</p>
                )}
              </div>
            
            
              <div className="col-10 text-center layout-design-2">
                  <img src={productdetails.CategoryImage} width={450} className="border border-2 mx-2" height={500} alt={productdetails.CategoryTitle} />  
              </div>
          </div>
          </div>

       <div className="col-6">
            <div className="overflow-auto "style={{height:450}}>
                 <h2  className="two-line-truncate">{productdetails.CategoryTitle}</h2>
              <p><b>Brand:</b><span>{productdetails.brand}</span></p>
              <p><b>Price:</b> <span className="bi bi-currency-rupee">{productdetails.price}</span></p>
              <p><b>Rating:</b> {productdetails.rating} <span className="bi bi-star-fill text-success"></span></p>
              <p><b>Discription:</b><span>{productdetails.CategoryDescription}</span></p> 
     
              <div>
                <button className="btn btn-warning " onClick={()=>handleAddToCart(productdetails)}>Add to Cart</button>
              </div>

             <p className="my-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam obcaecati ipsa fuga. Dignissimos quos, iste amet consequuntur, ullam repellat in eveniet labore at quae veritatis ducimus eligendi. Aliquid quod molestias deserunt minima expedita commodi obcaecati perferendis alias quae quam in atque autem, dolorem, a culpa unde aspernatur iure aperiam, repudiandae dignissimos libero nostrum porro praesentium. Quis odit ad dolorem quas minima dicta, culpa pariatur ab sit! Ipsum corrupti facere maxime error exercitationem quod cupiditate vero vel pariatur corporis, earum fugiat veniam quibusdam ad accusamus recusandae consequuntur architecto mollitia eligendi, praesentium dolor voluptate veritatis facilis! Harum voluptates eius pariatur animi ut.</p>
</div>

      

          </div>

      </div>





    </div>



       <FooterComponent></FooterComponent>




      
        </div>
    )
}







