import { useNavigate } from "react-router-dom";
import { SectionComponent } from "./sectionComponent";


export function NavBarComponent(){

const navigate = useNavigate();

    function handleLoginClick(){
        navigate('/login-page');
    }

    return(

        <div>
        <div className="main-heading container-fluid bg-dark" >

                <div className="d-flex justify-content-between navs p-3 container-fluid ">
                    <div>
                        <div>
                            <select className="ms-1 my-custom-select vendor">
                                <option className="" >HOME</option>
                                <option className="">Classic</option>
                                <option className="">Carousel</option>
                            </select>

                            <select className="ms-1 my-custom-select vendor">
                                <option className="">PAGES</option>
                                <option className="">Classic</option>
                                <option className="">Carousel</option>
                            </select>


                            <select className="ms-1 my-custom-select vendor">
                                <option className="">DOCS</option>
                                <option className="">Classic</option>
                                <option className="">Carousel</option>
                            </select>


                          
                           
                          
                        </div>




                    </div>

                    <div className="text-light fs-4 head vendor" style={{ letterSpacing: '2px' }}>VENDOR</div>

                    <div>
                        <div className="d-flex text-white align-items-center">
                            <button className="ms-3 btn text-light" onClick={handleLoginClick} style={{}}>LOG IN</button>
                        
                       <button className="bi ms-3 bi-search btn btn-light" ></button>
                            <div className=" ms-3 d-flex" style={{ fontSize: '12px' }}>
                                <div className="border border-1 p-1 text-center" style={{ width: '50px' }}>CART</div>
                                <div className="border border-1 p-1 p text-white" >
                                   
                        
                                </div>
                                
                            </div>
                        </div>

                    </div>
                </div>

                </div>

        </div>
    )
}