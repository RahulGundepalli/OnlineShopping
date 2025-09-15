import { useEffect, useRef, useState } from 'react';
import '../../components/Rahul/demo-style.css';
export function Caluclate(){

   //  const[gender,setGender] =useState();
    const[height,setHeight] =useState();

   

 

  
    
    
    return(
        <>
         <div className="container-fluid main-head p-4 mt-5 " style={{height:'100vh'}}>

           <div className='d-flex'>
            <div><img src="/imagess/ibmi.jpg" className="img-bmi"  alt="" /></div>
            <div className='ms-3'>
                <div className='fs-1'>BMI Caluclator</div>
                <div className='ms-1'>Body Mass Index</div>
            </div>
           </div>
        

             
             {/* <div className='row'>
                <div>Gender</div>
             </div>


             <div className='row'>
                <div>Male</div>
             </div>


             <div className='row'>
                <div>img</div>
             </div> */}




            <div className='bg-light text-dark p-5 mt-3 ram' >
                 <div className="d-flex justify-content-between ">
                <div className=''>
                      <div>GENDER</div>
                     <div className='d-flex mt-1 '>
                         <button className='btn btn-outline-danger w-25'  value="male">Male</button><h1>{height}</h1>
                         <button className='btn btn-outline-danger w-25 ms-2' value="female">Female</button>
                     </div>

                  <div className='mt-3'>
                    <div>HEIGHT</div>
                    <div className='mt-1'>
                    <input type="text" placeholder='FT'  className='FT-IN'  id='heightId' />
                    <input type="text" placeholder='IN' className='FT-IN ms-2' id='' /></div>
                  </div>

                </div>

                <div className='non'>
                     <div>AGE</div>
                     <input type="text" placeholder='' className='form-control' id='ag'/>

                     <div className='mt-4'>
                        <div>weight</div>
                        <div><input type="text" className='form-control' id='wt'/></div>
                     </div>
                </div>

                <div className=''>
                 <img src="/imagess/progress-bmi.JPG" className='progress ' alt="" />
                </div>
             </div>


           <div className='d-fle justify-content-center'>
              <button className='btn btn-warning text-white w-25 ' onClick={handleCaluclate}>Caluclate</button>
              {/* <h1>{gender}</h1> */}
              {/* <h1>{height}</h1>
               <h1>{age}</h1>
              <h1>{weight}</h1> */}
            <h1>{height}</h1>
           </div>
            </div>



            
          
            


          </div>

















            
        </>
    )
}