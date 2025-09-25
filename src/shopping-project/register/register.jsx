import axios from "axios";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import { string } from "yup";
import * as yup from "yup";

export function RegisterComponent(){

    
   const navigate = useNavigate();


    const formik= useFormik({

      initialValues:{
        UserId:'',
        UserName:'',
        Email:'',
        Password:'',
        Mobile:''
      },

      validationSchema:yup.object({

        UserId:yup.string().required("User Id Required").min(6,"minimum 6 charecters is required"),
        UserName:yup.string().required("UserName Required"),
        Email:yup.string().required("email required"),
        Password:yup.string().min(6,"min 6").max(35,"max 35").required("password is required"),
        Mobile:yup.string().matches(/\+91\d{10}/,"Invalid Mobile Number")
      }),
      onSubmit:(data)=>{
        console.log(data);
        //  alert("Are you sure?want register");
        //   navigate('/');

         axios.post("http://127.0.0.1:5231/user-register", data)
           .then(response=>{
                alert(response.data.message);
                navigate('/login-page');
            })
      }

    })

   

    return(
        <div className="container-fluid">

              
       <div className="w-100 p-3">
         <form onSubmit={formik.handleSubmit} noValidate className='d-flex justify-content-center' style={{color:"black"}}>

       <div className='bg-light overflow-auto p-4 border border-2'style={{width:'500px',height:'520px'}}>

          <h5>Register here</h5>
          <dl>

            <dt>User Id</dt>
          <dd><input type="text" className="form-control"  name='UserId' {...formik.getFieldProps("UserId")} /></dd>
           <dd className="text-danger">{(formik.touched.UserId && formik.errors.UserId)?formik.errors.UserId:null} </dd>

          <dt>UserName</dt>
          <dd><input type="text" className="form-control"  name='UserName'{...formik.getFieldProps("UserName")} /></dd>
           <dd className="text-danger">{(formik.touched.UserName && formik.errors.UserName)?formik.errors.UserName:null}</dd>
           
          
           <dt>Email</dt>
          <dd><input type="email" className="form-control" name='Email'  {...formik.getFieldProps("Email")}  /></dd>
           <dd className="text-danger">{(formik.touched.Email && formik.errors.Email)?formik.errors.Email:null}</dd>

          <dt>Password</dt>
          <dd><input type="password" className="form-control"  name='Password' {...formik.getFieldProps("Password")}/></dd>
           <dd className="text-danger">{(formik.touched.Password && formik.errors.Password)?formik.errors.Password:null}</dd>
        
         <dt>Mobile</dt>
          <dd><input type="text"  className="form-control" name='Mobile' {...formik.getFieldProps("Mobile")} /></dd>
           <dd className="text-danger">{(formik.touched.Mobile && formik.errors.Mobile)?formik.errors.Mobile:null}</dd>
         
        </dl>

       <div className='text-center '>
         <button disabled={(formik.isValid)?false:true}  type='submit' className='btn btn-warning w-100 mx-1'>Register</button>
         <button style={{display:(formik.dirty)?'inline':'none'}} type="submit" className="mx-2 btn btn-outline-secondary w-100 my-3 p-1">Save</button>
      {/* <div className="">
        
      </div> */}
       </div>
        <div>
         
        </div>

       </div>
      </form>
       </div>

       {/* <span className="border w-100 border-5">1</span> */}

       <div className=" p-2" style={{borderTop:'200px'}}>
             
             <div className="d-flex justify-content-center l">
              <p > Conditions of Use </p>
              <p className="mx-4"> Privacy Notice </p>
              <p>Help</p>
             </div>
                <div className="text-center">
                  <p>© 1996–2025, Amazon.com, Inc. or its affiliates</p>
                </div>
              
       </div>

        </div>
    )
}