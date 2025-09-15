export function Navbar(props){


    return(
        <nav className={`d-flex ${props.theme} justify-content-between align-items-center border border-1 p-3`}>
            <div>{props.brandName}</div>

            <div>
                {
                    props.MenuItems.map((item,index)=><span className="ms-5" key={index}>{item}</span>)
                }
            </div>

           {
                (props.singnin===true)?
                 <div className="btn btn-danger text-white">{props.sin}</div>
                 :null
           }
        </nav>
    )
}