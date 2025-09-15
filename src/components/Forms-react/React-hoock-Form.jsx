import { useForm } from "react-hook-form";

export function ReactRahul(){

    const{register,handleSubmit,formState:{errors}} =useForm();

        const submit =(values)=>{
            console.log(values);
        }
    return(
        <div>
            <h4>Register here,</h4>
            <form onSubmit={handleSubmit(submit)}>
                <dl>
                    <dt>UserName</dt>
                    <dd><input type="text" name="UserName" {...register("UserName",{required:true,minLength:6})}/></dd>
                    <dd className="text-danger">
                        {
                          (errors.UserName?.type==="required")?<span>Username required</span>:<span></span>
                          &&
                          (errors.UserName?.type==="minLength")?<span>Name to Short</span>:<span></span>
                        }
                         </dd>
                    <dt>Mobile</dt>
                    <dd><input type="text" name="Mobile"{...register("Mobile",{required:true,pattern:/\+91\d{10}/})} /></dd>
                    <dd className="text-danger">
                        {
                            (errors.Mobile?.type==="required")?<span>Mobile required</span>:<span></span>
                            &&
                            (errors.Mobile?.type==="pattern")?<span>Invalid Mobile</span>:<span></span>
                        }
                    </dd>
                </dl>
                 <button type="submit">Submit</button>
            </form>
           
        </div>
    )
}