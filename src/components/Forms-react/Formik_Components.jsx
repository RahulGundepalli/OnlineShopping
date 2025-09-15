import { useFormik, validateYupSchema } from "formik"
// import { max } from "moment"
import * as yup from "yup";

export function FormikComponents(){
 
    const formik =useFormik({
        initialValues:{
            UserName:'',
            Age:0,
            Email:'',
            Gender:'',
            City:'',
            Mobile:''
        },
        validationSchema:yup.object({
            UserName:yup.string().required("UserName Required").min(6,"Name to short 6 charectors required"),
            Age:yup.number("age should be in a number").min(18,"min 18").max(35,"max 35").required("age is required"),
            Email:yup.string().required("email required"),
            Mobile:yup.string().required("Mobile required").matches(/\+91\d{10}/,"Invalid Mobile Number")
        }),

        onSubmit:(data)=>{
            console.log(data);
        }

    })
    return(
        <div className="container-fluid">
            <h3>Register User</h3>
            <form onSubmit={formik.handleSubmit} noValidate>
                <dl>
                    <dt>User Name</dt>
                    <dd><input type="text" {...formik.getFieldProps("UserName")} name="UserName" /></dd>
                    <dd className="text-danger">{(formik.touched.UserName && formik.errors.UserName)?formik.errors.UserName:null}</dd>
                    <dt>Email</dt>
                    <dd><input type="text" {...formik.getFieldProps("Email")} name="Email" /></dd>
                    <dd className="text-danger">{(formik.touched.Email && formik.errors.Email)?formik.errors.Email:null}</dd>
                    <dt>Age</dt>
                    <dd><input type="age" {...formik.getFieldProps("Age")} name="Age" /></dd>
                    <dd className="text-danger">{(formik.touched.Age && formik.errors.Age)?formik.errors.Age:null}</dd>
                    <dt>Gender</dt>
                    <dd>
                        <input type="radio" onChange={formik.handleChange} name="Gender" value="Male"/> <label> Male</label>  
                        <input type="radio" onChange={formik.handleChange} name="Gender" value="Female"/> <label> Female </label>
                    </dd>
                    <dd className="text-danger"></dd>
                    <dt>City</dt>
                    <dd>
                        <select name="City" onChange={formik.handleChange}>
                            <option value="-1">Select City</option>
                            <option value="Delhi">Delhi</option>
                            <option value="Hyderabad">Hyderabad</option>
                        </select>
                    </dd>
                    <dd className="text-danger"></dd>
                    <dt>Mobile</dt>
                    <dd><input type="text" name="Mobile" {...formik.getFieldProps("Mobile")} /></dd>
                    <dd className="text-danger">{(formik.touched.Mobile && formik.errors.Mobile)?formik.errors.Mobile:null}</dd>
                </dl>
               
                <button disabled={(formik.isValid)?false:true} type="submit">Submit</button>
                <button style={{display:(formik.dirty)?'inline':'none'}}  type="submit" className="mx-2">Save</button>
            </form>
        </div>
    )
}






