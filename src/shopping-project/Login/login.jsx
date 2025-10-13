  import axios from "axios";
  import { useFormik } from "formik";
  import { useState } from "react";
  import { useCookies } from "react-cookie";
  import { Link, useNavigate } from "react-router-dom";
  // import { ForgotPasswordComponent } from "../forgotPassword/forgotPass";
  import { ForgotPasswordComponent } from "./forgotPassword/forgotPass";
  export function LoginComponent(){

  const[cookies,setCookie,removeCookie] = useCookies(['userName']);
    const [showForgotPassword, setShowForgotPassword] = useState(false); // ADD THIS STATE
    const navigate = useNavigate();



    const formik = useFormik({
      initialValues:{
        Email:'',
        Password:''
      },

      onSubmit:(user)=>{
        axios.get('http://127.0.0.1:5231/get-users')
        .then(response=>{
         
          const result = response.data.filter((item)=> item.Email.trim().toLowerCase() === user.Email.trim().toLowerCase());

          console.log("Found users:",result);
      
          if(result.length >0){
              // Try to find a user with matching password
      const matchedUser = result.find(item => item.Password === user.Password);  


            if(matchedUser){

              
              setCookie('userName',matchedUser.UserName);
                // console.log(item.userName);
                
              navigate('/')
                alert("Welcome to OnlineShopping")
            
            }
            else{
              alert("Invalid Password");
          
            }
          
          }

          else{
            alert("not found");
          }
        })
      }
    })



    function handleRegisterClick(){

      navigate('/register-page');


    }


      function handleForgotPasswordClick(){
        setShowForgotPassword(true);
      }

      function handleBackToLogin(){

        setShowForgotPassword(false);
      }

      if(showForgotPassword){
          return <ForgotPasswordComponent onBackToLogin={handleBackToLogin}/>
      }

      return(
          <div className="container-fluid">
      
        




          <form className='d-flex justify-content-center my-5' onSubmit={formik.handleSubmit} style={{color:"black"}}>

            
        <div className='bg-light   p-4 border border-2'style={{width:'500px',height:'330px'}}>
                  <h5>Login or create account</h5>
            
            <dl>

              <dt>Email</dt>
              <dd><input type="email" name="Email" value={formik.values.Email} className="form-control" onChange={formik.handleChange} /></dd>
              <dd className="text-danger"></dd>


            <dt>Password</dt>
            <dd><input type="password" name="Password"  value={formik.values.Password} className="form-control" onChange={formik.handleChange} /></dd>
            <dd className="text-danger"></dd>
            <Link onClick={handleForgotPasswordClick} className="d-flex justify-content-end">Forgot password</Link>

            
            
            
          
          </dl>

        <div className='text-center '>
          <button type='submit' className='btn btn-warning w-100 mx-1'>Login</button>
            <span>OR</span>   
          
          <div>
            <b>You have no account?</b>  <span className="text-decoration-underline" style={{cursor:"pointer"}} onClick={handleRegisterClick}>Register</span>
          </div>

        </div>
          <div>
          
          </div>

        </div>
        </form>



          </div>
      )
  }





//   // In login.jsx - fix the onSubmit function
// const formik = useFormik({
//   initialValues: {
//     Email: '',
//     Password: ''
//   },

//   onSubmit: (user) => {
//     axios.get('http://127.0.0.1:5231/get-users')
//     .then(response => {
//       // Filter users by email (case insensitive)
//       const results = response.data.filter((item) => 
//         item.Email.trim().toLowerCase() === user.Email.trim().toLowerCase()
//       );

//       console.log("Found users:", results);

//       if (results.length > 0) {
//         // Try to find a user with matching password
//         const matchedUser = results.find(item => item.Password === user.Password);

//         if (matchedUser) {
//           setCookie('userName', matchedUser.UserName);
//           navigate('/');
//           alert("Welcome to OnlineShopping");
//         } else {
//           alert("Invalid Password");
//         }
//       } else {
//         alert("Email not found");
//       }
//     })
//     .catch(error => {
//       console.error("Login error:", error);
//       alert("Login failed");
//     });
//   }
// });