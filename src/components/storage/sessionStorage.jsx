//     // import { useState } from "react";

// import { useState } from "react"

//     export function SessionStorage(){
//     const[uname,setUname]=useState('');
       
//     function handleNameChange(e){

//         setUname(e.target.value);

//     }

//     function handleSigninClick(){
//         sessionStorage.setItem("UserName",uname);
//         alert("Singn Successfully");
//         window.location.reload();
//     }

//     function handleSignOutClick(){
//         sessionStorage.removeItem("UserName");
//         alert("SignOut Succesfully");
//         window.location.reload();
//     }

    
//         return(
    
//             <div className="container-fluid p-3 border border-1">
             
//                     <header className="d-flex justify-content-between">
                        
//                      <div className="fs-4 fw-bold">Shopping.</div>
                     
//                         {
//                             (sessionStorage.getItem("UserName")===null)?
//                             <div>
                                
                              
//                                  <input onChange={handleNameChange} type="text" /><button  onClick={handleSigninClick} className="btn text-white ms-1 btn-danger">SignIn</button>
                          
                        
//                         </div>:<div>
//                             <span>{sessionStorage.getItem("UserName")}</span>
//                             <button onClick={handleSignOutClick} className="btn btn-danger">SignOut</button>
//                         </div>
//                         }
                     

                        
//                     </header>

//             </div>
//         )
//     }




    import { useState } from "react";

    export function SessionStorage(){

        const[uname,setUname]=useState('');

        function handleChange(e){

            setUname(e.target.value);
        }

        function singnClick(){
            sessionStorage.setItem("UserName",uname);
            alert("SignIn successfully");
            window.location.reload();
        }

        function singOutClick(){
            sessionStorage.removeItem("UserName");
            alert(`SignOut successfully ${uname}`);
            window.location.reload();
        }

        

        return(
            <div className="container-fluid">
                <header className="d-flex justify-content-between">
                    <div>Shopping.</div>
                    
                        {
                            (sessionStorage.getItem("UserName")===null)?
                            <div>
                                
                                   <input type="text" onChange={handleChange}/><button className="btn btn-danger" onClick={singnClick}>SignIn</button>
                                
                            </div>:
                            
                             <div>
                               <span>{sessionStorage.getItem("UserName")}</span>
                               <button onClick={singOutClick} className="btn btn-danger">SinOut</button>
                             </div>

                        }

                    

                </header>

            </div>
        )
    }