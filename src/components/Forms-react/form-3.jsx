// import { useState } from "react"
// import { Formik, useFormik } from "formik"



// export function Forms_demo(){

//     const formik =useFormik({
//         initialValues:{
//             UserName:'',
//             email:'',
//             age:0,
//             Gender:''
//         },
//         onSubmit:(data)=>{
//             console.log(data);
//         }
//     })


        
  
//     return(
//         <div className="container-fluid">
//             <h2>Register Here</h2>
//            <form onSubmit={formik.   }>

//             <dl>
//                 <dt>UserName</dt>
//                 <dd><input type="text" name="UserName" onChange={formik.handleChange}/></dd>
//                 <dt>Email</dt>
//                 <dd><input type="text"name="email"  onChange={formik.handleChange} /></dd>
//                 <dt>Age</dt>
//                 <dd><input type="text" name="age"  onChange={formik.handleChange}/></dd>
//                 <dt>Gender</dt>
//                 <dd> 
//                     <input type="radio" name="Gender" value="Male"   onChange={formik.handleChange} /><label>Male</label>
//                     <input type="radio" name="Gender" value="Femail" onChange={formik.handleChange}/><label>Female</label>
//                  </dd>
//             </dl>
//             <button type="submit">Submit</button>
//            </form>


//            <h1></h1>
//            <h1></h1>
//            <h1></h1>
//            <h1></h1>

//         </div>
//     )
// }





import { useEffect, useState } from "react"
import { Formik, useFormik } from "formik";

export function Forms_demo(){

    const[details,setDetails] =useState({userName:'',Password:''})
    const formik = useFormik({
        initialValues:{
               userName:'',
               Password:''
        },
        onSubmit:(data)=>{
            console.log(data);
            setDetails(data);
            details.map((msg,index)(
                <div key={index}>
                    {/* <h1>{msg.userName}</h1> */}
                    console.log(msg.userName)
                </div>
            ))
           
        }


        

    })


    useEffect(()=>{
        // setDetails(data);
    })

    return(

        <div>
            <h1>Register here,</h1>
            <form onSubmit={formik.handleSubmit}>
                <dl>
                    <dt>UerName</dt>
                    <dd><input type="text" name="userName" onChange={formik.handleChange} /></dd>
                    <dt>Password</dt>
                    <dd><input type="text" name="Password" onChange={formik.handleChange}/></dd>
                </dl>
                <button type="submit">Submit</button>
            </form>
        </div>
    )

}