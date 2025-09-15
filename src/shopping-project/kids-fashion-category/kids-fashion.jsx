import { FooterComponent } from "../footer";
import { HomeComponent } from "../home";

export function KidsFashion(){
    return(
        <div className="container-fluid">

           <div>
                                         <HomeComponent></HomeComponent>
                                     
                                     </div>
                                         <h1>Kids Fashion</h1>
                      
                                         
                             
                                         
                     
                                         <div className="d-flex justify-content-around p-3 bg-dark" >
                                             {/* {
                                                 menfashion.map((item,index)=>(
                     
                                                     <div className="" key={index}>
                                                             <nav className="border" >
                                                                 <div className="btn">
                                                                     <button onClick={()=> handleProductCategoryClick(item.categoryName)}  className="border chair btn btn-dark">{item.categoryName}</button>
                                                                 </div>
                                                             </nav>      
                                                     </div>
                                                 ))
                                             }
                     
                      */}
                                             
                                         </div>
                     
                                             
                                             <div className="d-flex p-3 justify-content-between">
                                                 {/* {
                     
                                                 zeans.map((zean,count)=>(
                                                    <div className="d-flex ">
                                                      <div key={count} className="card">
                                                        <div className="card-header">
                                                             <img src={zean.CategoryImage} width={250} height={300} alt="" />
                                                        </div>
                     
                                                        <div className="card-body">
                                                              <h5>{zean.CategoryTitle}</h5>
                                                               <p>{zean.CategoryDescription}</p>
                                                        </div>
                     
                     
                                                        <div className="card-footer text-center">
                                                         <button onClick={()=>ShowProductClick(zean)} className="btn btn-warning w-100 cursor-pointer">Show</button>
                     
                                                        </div>
                                                     
                                                     </div>
                                                    </div>
                                                 ))
                     
                                                 } */}
                                             </div>
                                         
                     
                                         
                                         <div className="my-5">
                                             <FooterComponent />
                                         </div>
              
        </div>
    )
}