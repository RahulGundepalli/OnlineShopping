import {useCaptcha}  from '../../Hooks/hoock';
import {useFetch}  from '../../Hooks/fetch';

function Login(){

    let code = useCaptcha();
    let categories =useFetch('https://fakestoreapi.com/products/categories');
    
    return(
        
        <form>

           <dl>
            <dt>UserName</dt>
             <dd><input type="text"/></dd>
             <dt>email</dt>
             <dd><input type="email" /></dd>
             <dt>password</dt>
             <dd><input type="password" /></dd>
           </dl>

           <button>Login</button>

           <div className='border bg-dark text-white ms-2 mt-2 w-25 p-1'>
            {code}
           </div>

             <ul>
                {
                     categories.map(category=><li key={category}>{category}</li>)

                    // categories.map((category,index)=>(<li key={index}>{category}</li>))
                }
             </ul>

        </form>

    )
}

export default Login;