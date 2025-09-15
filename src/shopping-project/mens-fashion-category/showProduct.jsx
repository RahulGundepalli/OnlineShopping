import axios from "axios"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { FooterComponent } from "../footer";
import '../../shopping-project/style.css'
// import { NavBarComponent } from "../navbarComponent";
import { HomeComponent } from "../home";


export function ShowProduct({addToCart}){
    console.log("addToCart prop:", addToCart);

    const[productdetails,setProductDetails] = useState({ productId: '', images:[], CategoryTitle: '', categoryName: '', brand: '',price:'',rating:'', CategoryImage:'',CategoryDescription:''})
  
   const[prevSrc,setPrevSrc] = useState('/images/cloth-1.jpg');

const { category, productId } = useParams();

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
        console.log(pro)
        alert("Cart added Succesfully");
        addToCart(pro);
    }


    return(
        <div className="container-fluid">


                   {/* <NavBarComponent></NavBarComponent> */}

                   <HomeComponent/>


               {/*----------------  */}

               <h1>Showing Products </h1>

 <div className="container-fluid p-2" >
     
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
            
            
              <div className="col-10 text-center">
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
                <button className="btn btn-warning " onClick={() => {  console.log("Add to Cart button clicked");  addToCart(productdetails)}}>Add to Cart</button>
                <button className="btn btn-outline-danger mx-2">Buy Now</button>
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







