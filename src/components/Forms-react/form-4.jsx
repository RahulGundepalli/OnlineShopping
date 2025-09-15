import { Formik,Form, Field,ErrorMessage } from "formik"
import * as yup from "yup";

    

// export function FormValidD(){
// return(
//     <div className="container-fluid">
//         <h2>Register here,</h2>
//         <Formik initialValues={{UserName:'',Age:0}}
        
//             validationSchema={yup.object({UserName:yup.string().required("UserName Required").min(6,"min 6 chars"),
//              Age:yup.number("value must be a Number").min(18,"min 18").max(35,"Max age 35").required("Age required"),


//             })}
//         onSubmit={(values)=>{
//             console.log (values);
//         }}
//         >

//            {
//              form=> <Form>
//                 <dl>
//                     <dt>UserName</dt>
//                       <dd><Field type="text" name="UserName"></Field></dd>
//                        <dd className="text-danger"><ErrorMessage name="UserName"></ErrorMessage></dd>

//                     <dt>Age</dt>
//                     <dd><Field type="text" name="Age"></Field></dd>
//                     <dd className="text-danger"><ErrorMessage name="Age"></ErrorMessage></dd>
//                 </dl>
//                <button disabled={(form.isValid)?false:true} type="submit">Submit</button>
//             </Form>
//            }
//         </Formik>
//     </div>
// )
// }




export function FormValidD(){
    return(
        <div className="containe-fluid">
             <Formik initialValues={(UserName:'',Age:'')}>
                <Form>

                </Form>

             </Formik>
           
        </div>
    )
}