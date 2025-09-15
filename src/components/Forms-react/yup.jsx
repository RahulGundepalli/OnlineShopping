import { useFormik } from "formik"
import * as yup from "yup";
export function Form(){

    const formik =useFormik({
        initialValues:{
            UserName:'',
            email:'',
            age:0,
            gender:'',
            City:'',
            mobile:''
        },

        validationSchema:yup.object({

            UserName:yup.string().required("UserName required").min(4,"Minimum 4 charecters"),
            age:yup.number("Number required").min(18,"Age min 18").max(35,"Max age 35"),
            email:yup.string().email("Invalid Email").required("email required"),
                // gender:yup.string()
                mobile:yup.string().required("Mobile required").matches(/\+91\d{10}/,"Invalid"),

        }),
        onSubmit:(data)=>{
            console.log(data);
        }


    })
    return(
        <div className="container-fluid">

             <h1>Register Here,</h1>
            <form onSubmit={formik.handleSubmit} noValidate>
                <dl>
                    <dt>UserName</dt>
                    <dd><input type="text" name="UserName" onChange={formik.handleChange} /></dd>
                    <dd className="text-danger">{formik.errors.UserName}</dd>
                    <dt>Email</dt>
                    <dd><input type="text" name="email" onChange={formik.handleChange} /></dd>
                     <dd className="text-danger">{formik.errors.email}</dd>
                    <dt>Age</dt>
                    <dd><input type="text" name="age" onChange={formik.handleChange}/></dd>
                     <dd className="text-danger">{formik.errors.age}</dd>
                    <dt>Gender</dt>
                     <dd>
                        <input type="radio" name="gender" onChange={formik.handleChange} value="male"/><label>Male</label>
                        <input type="radio" name="gender" onChange={formik.handleChange} value="female"/><label>Female</label>
                     </dd>
                      <dd className="text-danger">{formik.errors.gender}</dd>
                    <dt>City</dt>
                   <dd>
                     <select name="City" onChange={formik.handleChange}>
                        <option value="-1">Select one</option>
                        <option value="Hyderabad">Hyderabad</option>
                        <option value="Bengulooru">Bengulooru</option>
                        <option value="Chennai">Chennai</option>
                    </select>
                   </dd>
                    <dd className="text-danger">{formik.errors.City}</dd>
                   <dt>Mobile</dt>
                   <dd><input type="text" name="mobile"onChange={formik.handleChange}/></dd>
                    <dd className="text-danger">{formik.errors.mobile}</dd>
                </dl>

                <button type="submit">Submit</button>
            </form>
           
             
        </div>
    )
}