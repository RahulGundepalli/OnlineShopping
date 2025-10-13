import { BrowserRouter,Routes,Route } from "react-router-dom";
import { HomeComponent } from "./home";
import '../../src/shopping-project/style.css';
import { SectionComponent } from "./sectionComponent";
import { useState } from "react";
import { MenFashionJeans } from "./men-fashion";
// import { KidsFashion } from "./kids-fashion-category/kids-fashion";
// import { WomenFashion } from "./women-fashion";
import { MenFashionCloths } from "./mens-fashion-category/men-fashion-cloths";
import { MenFashionTshirts } from "./mens-fashion-category/men-fashion-tshirts";
import { LoginComponent } from "./Login/login";
import { RegisterComponent } from "./register/register";
import { CaroselDemo } from "./demo";
import { WomenFashion } from "./women-fashion-category/women-fashion";
import { KidsFashion } from "./kids-fashion-category/kids-fashion";
import { ShowCartList } from "./showCartItemList/showcartList";
import { SearchResult } from "./searchResult/searchresult";
import { ShowProduct } from "./mens-fashion-category/showProduct";
// import { ShowProduct } from "./showProduct/showProduct";


// import { CategoryProduct } from "./categoryProduct";
// import { ShowProduct } from "./mens-fashion-category/showProduct ";



export function IndexComponent(){

const[cartItem,setCartItem] = useState([])
  function  handleAddToCart(product){

    setCartItem(cartItem=>[...cartItem,product]);


     
  }

  function handleRemoveFromCart(indexToRemove){

    setCartItem(newCart=> newCart.filter((item,index)=> index!==indexToRemove));

  }
    return(

      
        <div className="container-fluid">

               <BrowserRouter>

                    <header  style={{ backgroundSize: "100% auto" }} className="">
                        <Routes>
                            <Route path="/" element={ <> <HomeComponent cartCount={cartItem.length} cartItems={cartItem} />
                                   <SectionComponent addToCart={handleAddToCart} /></>}>
                            </Route>
                        </Routes>
                    </header>

                        <section>
                          <Routes>
                          
                            {/* <Route path="/" element={<SectionComponent addToCart={handleAddToCart}/>}></Route> */}
                            {/* <Route path="/Men-fashion"element={<MenFashionJeans/>}></Route> */}

                            <Route path="/search/:query" element={<SearchResult/>}></Route>
                            <Route path="/kids-fashion" element={<KidsFashion/>}></Route>
                            <Route path="/women-fashion"  element={<WomenFashion/>}></Route>
                           
                            <Route path="/men-fashion" element={<MenFashionJeans cartItems={cartItem} cartCount={cartItem.length } addToCart={handleAddToCart}/>} ></Route>
                        
                            <Route path="/men-fashioonCloth" element={<MenFashionCloths cartItems={cartItem} cartCount={cartItem.length}/>}></Route>
                            <Route path="/men-fashionTshirts" element={<MenFashionTshirts/>}></Route>
                        
                            {/* <Route path="/product/:category/:productId" element={<CategoryProduct/>}></Route> */}
                             <Route path="/login-page" element={<LoginComponent/>}></Route>
                             <Route path="/register-page" element={<RegisterComponent/>}></Route>
                             {/* <Route path="/get-menfashion-zeeans-product-view" element={<MenFashionJeans/>}></Route> */}

                             <Route path="/cart-item-list"  element={<ShowCartList cartItems={cartItem} handleRemove={handleRemoveFromCart}/>}></Route>

                             <Route path="/search-result" element={<SearchResult  />}></Route>
                             <Route path="/product/:category/:productId"  element={<ShowProduct addToCart={handleAddToCart} cartCount={cartItem.length} cartItems={cartItem} />} />
                         </Routes>

                         


                      </section>


                    
               </BrowserRouter>
        </div>
    )
}


