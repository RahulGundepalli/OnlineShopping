import "./home.css";
import Login from "../login/login";
export function     Home(){
    
    var title = prompt("Plese enter title");

    return(

     <>
    
    <header>
        <h2 className="text-style">{title}</h2>
    </header>

     <section>
            <Login></Login>
      </section>

     </>
    )


}