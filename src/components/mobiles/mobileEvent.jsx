// import axios from "axios";
// import { useEffect, useState } from "react";

// export function MouseEvents(){

//     const [mobileImages,setMobileImages]=useState([{image:''}])
//     useEffect(()=>{

//         axios.get("/mobiles.json")
//         .then(response=>{
//             // console.log(response);
//             setMobileImages(response.data);
//         })
//     },[])


//     function  handleMouseOver(){

//         set
//     }
//     return(
//         <div className="container-fliud">
//             <div className="mt-4">
//                 <div className="col-1">
//                     {
//                          mobileImages.map((mobile,index)=>
//                             <div key={index} className="my-4">
//                                 <img src={mobileImages.Image} alt="" onMouseOver={handleMouseOver} width="50" height="50"/>
                              
//                             </div>


//                     )}
                       
 
//                 </div>

//                 <div className="col-11">
//                       <img src="" alt="" />
//                 </div>
//             </div>

//         </div>
//     )

// }

import axios from "axios";
import { useEffect, useState } from "react";
// import './mouse-demo.css';




export function MouseDemo(){

    const [mobiles, setMobiles] = useState([{image:''}]);
    const [previewSrc, setPreviewSrc] = useState('imagess/m-1.JPG');


    useEffect(()=>{

        axios.get('mobile.json')
        .then(response=>{
            setMobiles(response.data);
        })

    },[])

    function handleMouseOver(e){
        setPreviewSrc(e.target.src);
    }

    return(
        <div className="container-fluid">
            <div className="row mt-4 ">
                <div className="col-1 " >
                    {
                        mobiles.map((mobile,i)=>
                        <div key={i} className="my-4 border border-1 p-2 border-dark">
                          <img onMouseOver={handleMouseOver} width="50" height="50" src={mobile.image} />
                        </div>)
                    }
                </div>
                <div className="col-11">
                    <img src={previewSrc} width="300" height="400"/>
                </div>
            </div>
        </div>
    )
}