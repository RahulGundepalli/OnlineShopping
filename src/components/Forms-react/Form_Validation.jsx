// import { useFormik } from "formik"

// export function FormValid(){

//     function ValidateUser(FormData){
//         var errors ={UserName:'',email:'',age:'',gender:'',City:'',mobile:''};

//         if(FormData.UserName.length===0){

//             errors.UserName="Username required"
//         }
//         else{
//             if(FormData.UserName.length<6){
//                 errors.UserName="UserName can't be less than 4 charectors";
//             }
//         }

//         if(FormData.email.length===0){
//             errors.email="Invalid Email address";
//         }
//         else{
//             errors.email='';

//         }

//         if(FormData.age===''){
//             errors.age='Please enter the age';
//         }
//         else{
//             if(isNaN(FormData.age)){
//                 errors.age="Age must be in Numbers";
//         }
//         else{
//             errors.age='';
//         }

//     }

//         if(FormData.City==="-1"){
//             errors.City="Please Select Your City";
//         }
//         else{
//             errors.City='';
//         }

//         if(FormData.gender===''){
//             errors.gender="Please select your Gender";
//         }
//         else{
//             errors.gender='';
//         }

//        if(FormData.mobile.match(/\+91\d{10}/)){
//         errors.mobile='';
//        }
//        else{
//         errors.mobile='Invalid Mobile number Please check..Eg:+91 10 gitis';
//        }

//         return errors   ;
        
//     }

//     const formik = useFormik({
//         initialValues:{
//             UserName:'',
//             email:'',
//             age:0,
//             gender:'',
//             City:'',
//             mobile:''
//         },
//         validate:ValidateUser,
//         onSubmit:(data)=>{
//             console.log(data);
//         }

        


//     })

//     return(
//         <div className="container-fluid">
//             <h1>Register Here,</h1>
//             <form onSubmit={formik.handleSubmit} noValidate>
//                 <dl>
//                     <dt>UserName</dt>
//                     <dd><input type="text" name="UserName" onChange={formik.handleChange}  /></dd>
//                     <dd className="text-danger">{formik.errors.UserName}</dd>
//                     <dt>Email</dt>
//                     <dd><input type="text" name="email" onChange={formik.handleChange} /></dd>
//                      <dd className="text-danger">{formik.errors.email}</dd>
//                     <dt>Age</dt>
//                     <dd><input type="text" name="age" onChange={formik.handleChange}/></dd>
//                      <dd className="text-danger">{formik.errors.age}</dd>
//                     <dt>Gender</dt>
//                      <dd>
//                         <input type="radio" name="gender" onChange={formik.handleChange} value="male"/><label>Male</label>
//                         <input type="radio" name="gender" onChange={formik.handleChange} value="female"/><label>Female</label>
//                      </dd>
//                       <dd className="text-danger">{formik.errors.gender}</dd>
//                     <dt>City</dt>
//                    <dd>
//                      <select name="City" onChange={formik.handleChange}>
//                         <option value="-1">Select one</option>
//                         <option value="Hyderabad">Hyderabad</option>
//                         <option value="Bengulooru">Bengulooru</option>
//                         <option value="Chennai">Chennai</option>
//                     </select>
//                    </dd>
//                     <dd className="text-danger">{formik.errors.City}</dd>
//                    <dt>Mobile</dt>
//                    <dd><input type="text" name="mobile"onChange={formik.handleChange}/></dd>
//                     <dd className="text-danger">{formik.errors.mobile}</dd>
//                 </dl>

//                 <button type="submit">Submit</button>
//             </form>
//             <h5>Plese check the following errors</h5>
//             <ul className="list-unstyled text-danger">
//                 {
//                     Object.keys(formik.errors).map(key=> <li key={key}>{formik.errors[key]}</li>)
//                 }
//             </ul>   

//         </div>
//     )
// }


// <dd><input type="text" name="UserName" onChange={formik.handleChange} value={formik.values.UserName} /></dd>

import { useFormik } from "formik";
import { useEffect } from "react";

export function FormValid() {
  function ValidateUser(FormData) {
    const errors = {};

    if ( FormData.UserName.length === 0) {
      errors.UserName = "Username required";
    } else if (FormData.UserName.length < 4) {
      errors.UserName = "UserName can't be less than 4 characters";
    }

    if ( FormData.email.length === 0) {
      errors.email = "Email is required";
    }

    if ( FormData.age === '') {
      errors.age = "Please enter the age";
    } else if (isNaN(FormData.age)) {
      errors.age = "Age must be a number";
    }

    if (!FormData.gender) {
      errors.gender = "Please select your Gender";
    }

    if ( FormData.City === "-1") {
      errors.City = "Please select your City";
    }

    if (!FormData.mobile.match(/^\+91\d{10}$/)) {
      errors.mobile = "Invalid Mobile number. Eg: +91XXXXXXXXXX";
    }

    return errors;
  }

  const formik = useFormik({
    initialValues: {
      UserName: '',
      email: '',
      age: '',
      gender: '',
      City: '-1',
      mobile: ''
    },
    validate: ValidateUser,
    onSubmit: (data) => {
      console.log("✅ Form Submitted:", data);
    }
  });

  // Log current form values for debugging
  useEffect(() => {
    console.log("Current Form Values:", formik.values);
  }, [formik.values]);

  return (
    <div className="container-fluid">
      <h1>Register Here</h1>
      <form onSubmit={formik.handleSubmit} noValidate>
        <dl>
          <dt>UserName</dt>
          <dd>
            <input
              type="text"
              name="UserName"
              onChange={formik.handleChange}
              value={formik.values.UserName}
            />
          </dd>
          <dd className="text-danger">{formik.errors.UserName}</dd>

          <dt>Email</dt>
          <dd>
            <input
              type="text"
              name="email"
              onChange={formik.handleChange}
              value={formik.values.email}
            />
          </dd>
          <dd className="text-danger">{formik.errors.email}</dd>

          <dt>Age</dt>
          <dd>
            <input
              type="text"
              name="age"
              onChange={formik.handleChange}
              value={formik.values.age}
            />
          </dd>
          <dd className="text-danger">{formik.errors.age}</dd>

          <dt>Gender</dt>
          <dd>
            <input
              type="radio"
              name="gender"
              value="male"
              onChange={formik.handleChange}
              checked={formik.values.gender === "male"}
            /> <label>Male</label>
            <input
              type="radio"
              name="gender"
              value="female"
              onChange={formik.handleChange}
              checked={formik.values.gender === "female"}
            /> <label>Female</label>
          </dd>
          <dd className="text-danger">{formik.errors.gender}</dd>

          <dt>City</dt>
          <dd>
            <select name="City" onChange={formik.handleChange} value={formik.values.City}>
              <option value="-1">Select one</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Bengulooru">Bengulooru</option>
              <option value="Chennai">Chennai</option>
            </select>
          </dd>
          <dd className="text-danger">{formik.errors.City}</dd>

          <dt>Mobile</dt>
          <dd>
            <input
              type="text"
              name="mobile"
              onChange={formik.handleChange}
              value={formik.values.mobile}
            />
          </dd>
          <dd className="text-danger">{formik.errors.mobile}</dd>
        </dl>

        <button type="submit">Submit</button>
      </form>

      <h5>Please check the following errors:</h5>
      <ul className="list-unstyled text-danger">
        {Object.keys(formik.errors).map(key =>
          formik.errors[key] && <li key={key}>{formik.errors[key]}</li>
        )}
      </ul>
    </div>
  );
}

