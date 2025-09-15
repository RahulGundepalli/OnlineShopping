import axios from "axios";
import { useEffect, useRef, useState } from "react"



// import axios from "axios";
// import { useEffect, useRef, useState } from "react"

export function Cards(){

    const[product,setProduct] =useState(
        {
            id:0,
            title:'',
            price:0,
            category:'',
            image:null,
            discription:'',
            rating:
                {
                    rate:0,
                    count:0
                }
        }
    );

      const [status, setStatus] = useState('Slide Show - Manual');

    let productID = useRef(1);
    let thread = useRef(null);



    function LoadProduct(id){
        axios.get(`https://fakestoreapi.com/products/${id}`)
        .then(response=>{
            setProduct(response.data);
        })
    };


    function AutoLoadProduct(){
        productID.current = productID.current+1;
        axios.get(`https://fakestoreapi.com/products/${productID.current}`)
        .then(response=>{
            setProduct(response.data);
        })
    }

    useEffect(()=>{
 
        LoadProduct(1);

    },[]);


    function handleNextClick(){
        productID.current=productID.current+1;

        LoadProduct(productID.current);
        setStatus("slide show-manual")

    }

    function handlePrevClick(){
        productID.current=productID.current-1;
        LoadProduct(productID.current);
          setStatus('Slide Show - Manual');
    }


    function handleSliderChange(e){

        productID.current = parseInt(e.target.value);
        LoadProduct(productID.current)
    }


    function handlePlayClick(){
        thread.current =setInterval(AutoLoadProduct,5000);
    }

      function handlePauseClick(){
        clearInterval(thread.current);
        productID.current = productID.current;
        setStatus('Slide Show - Paused');
    }

    return(
        <div className="container-fluid d-flex justify-content-center mt-5">

            <div className="card w-50">

                <div className="card-header text-center ">{product.title}</div>



                <div className="card-body">
                    <div className="row">
                        <div className="col-1 d-flex justify-content-center align-items-center flex-column">
                            <button className="bi bi-chevron-left btn btn-dark" onClick={handlePrevClick}></button>
                        </div>
                        <div className="col-10">
                            <img src={product.image} width="100%" height="300px" alt="" />
                            <div>
                                <input type="range" className="form-range mt-2" onChange={handleSliderChange}  value={productID.current} min="1" max="20" />
                            </div>
                        </div>
                        <div className="col-1 d-flex justify-content-center align-items-center flex-column">
                             <button className="bi bi-chevron-right btn btn-dark" onClick={handleNextClick}></button>
                        </div>

                    </div>
                </div>





                <div className="card-footer text-center">

                    <button onClick={handlePlayClick} className="btn btn-success mx-2   bi bi-play"></button>
                    <button onClick={handlePauseClick} className="btn  btn-danger bi bi-pause"></button>
                </div>
            </div>

        </div>
    )
}


// // import axios from "axios";
// // import { useEffect, useRef, useState } from "react"

// // export function Cards(){

// //     const[product,setProduct] =useState({id:0, title:'',price:0,category:'',image:'null',discription:'',rating:{rate:0,count:0}});

// //     var productId=useRef(1);
// //      let thread = useRef(null);


// //     function LoadProduct(id){
// //         axios.get(`https://fakestoreapi.com/products/${id}`)
// //         .then(response=>{
// //             setProduct(response.data);
// //         })
// //     };

// //     function AutoLoadProduct(){
// //         productId.current+=1;
// //         axios.get(`https://fakestoreapi.com/products/${productId.current}`)
// //         .then(response=>{
// //             setProduct(response.data);
// //         })
// //     }


// //     useEffect(()=>{
// //         LoadProduct(1);
// //     },[]);


 



// //     function handleRightClick(){

// //        productId.current +=1;

// //        LoadProduct(productId.current);
// //     }



// //     function handleLeftClick(){
// //         productId.current -=1;
// //         LoadProduct(productId.current);
// //     }
// //     return(
// //         <div className="container-fluid d-flex justify-content-center mt-4">
// //             <div className="card w-50">
// //                 <div className="card-header text-center" style={{height:'80px'}}>
// //                     <div className="mt-2">{product.title}</div>
// //                 </div>

// //                 <div className="card-body ">
// //                     <div className="row">
// //                            <div className="col-1 d-flex justify-content-center flex-column align-items-center">
// //                                <button onClick={handleLeftClick} className="bi btn btn-dark bi-chevron-left"></button>
// //                            </div>
// //                            <div className="col-10">
// //                                      <img src={product.image} width="100%" height="300px"    alt="" />
// //                            </div>
// //                            <div className="col-1 d-flex justify-content-center flex-column align-items-center">
// //                                  <button className="bi btn btn-dark bi-chevron-right" onClick={handleRightClick}></button>
// //                            </div>
// //                     </div>
// //                 </div>


// //                 <div className="card-footer text-center">
// //                     <button className=" bi bi-pause btn btn-warning"></button>
// //                           <button className="bi bi-play btn btn-primary ms-2"></button>
// //                 </div>
                          
// //             </div>

// //         </div>
// //     )
// // }



// export function Cards(){

//     const[product,setProduct] =useState({
//         id:0,
//         title:'',
//         price:0,
//         category:'',
//         rating:{
//             rate:0,
//             count:0
//         },
//         image:null,
//         discription:''

//     })


    
//     return(

//                <div className="container-fluid d-flex" style={{height:'300px'}}>
//                 <div className="cards">
//                     <div className="card-header">
//                     header
//                     </div>

//                     <div className="card-body">
//                         <div className="row">
//                             <div className="col-1">
//                                 <button className="bi bi-chevron-left"></button>
//                             </div>

//                             <div className="col-10">
//                                 <div><img src={} alt=""  width="100%" height="350px"/></div>
//                             </div>

//                             <div className="col-1">
//                                 <button className="bi bi-chevron-right"></button>
//                             </div>

//                         </div>
//                     </div>

//                     <div className="card-footer"></div>

//                 </div>

//                </div>
//     )
// }