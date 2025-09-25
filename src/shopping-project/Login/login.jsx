import axios from "axios";
import { useFormik } from "formik";
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";

export function LoginComponent(){

const[cookies,setCookie,removeCookie] = useCookies(['userName']);

  const formik = useFormik({
    initialValues:{
      userName:'',
      password:''
    },

    onSubmit:(user)=>{
      axios.get('http://127.0.0.1:5231/get-users')
      .then(response=>{
        let result = response.data.find((item)=>item.userName===user.userName)
        console.log(user.userName);
     
        if(result){
          if(result.password===user.password){
            
            setCookie('userName',user.userName);
              console.log(item.userName);
            navigate('/')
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


  const navigate = useNavigate();

  function handleRegisterClick(){

    navigate('/register-page');


  }
    return(
        <div className="container-fluid">
    
       




        <form className='d-flex justify-content-center my-5' onSubmit={formik.handleSubmit} style={{color:"black"}}>

          
       <div className='bg-light   p-4 border border-2'style={{width:'500px',height:'330px'}}>
                <h5>Login or create account</h5>
          
          <dl>

            <dt>UserName</dt>
            <dd><input type="text" name="userName" className="form-control" onChange={formik.handleChange} /></dd>
            <dd className="text-danger"></dd>


          <dt>Password</dt>
          <dd><input type="password" name="password" className="form-control" onChange={formik.handleChange} /></dd>
          <dd className="text-danger"></dd>

           
          
           
         
        </dl>

       <div className='text-center '>
         <button type='submit' className='btn btn-warning w-100 mx-1'>Login</button>
           <span>OR</span>   
         
         <div>
             <span className="text-decoration-underline" style={{cursor:"pointer"}} onClick={handleRegisterClick}>Register</span>
         </div>

       </div>
        <div>
         
        </div>

       </div>
      </form>



        </div>
    )
}