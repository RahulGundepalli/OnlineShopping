export function FooterComponent(){

    // if(FooterComponent>0){
    //  return new Error("Footer Errror came");
    //  ;
     
    // }

    return(

        <div className="container-fluid bg-dark w-100 h-75" >

            <div className="row">

                    <div className="col text-white">
                        <div>
                          <p className=" align-items-center  p-4">Thanks to Opumo for the images used in this demo theme. Head over to their store to get these products. </p>
                        </div>
                       
                       <div className="mx-3">
                        <h4>LINKS</h4>
                          <div className="row p-3">
                            <div className="col btn">
                                <button className="border btn btn-dark">About</button>
                                <button className="mx-2 border btn btn-dark">FAQ</button>
                                <button className="btn border btn-dark">Terms of use</button>
                            </div>
                            <div className="col btn">
                                <button className="btn border btn-dark">Contact Us</button>
                                <button className="btn border mx-2 btn-dark">Blog</button>
                            </div>
                          </div>
                       </div>
                      
                    </div>

                    <div className="col text-white p-4 border-start">
                        <p>Subscribe</p>
                        <div className="input-group w-50">
                            <input type="text" className="form-control"  placeholder="Email"/>
                            <button className="btn btn-warning ">Subscribe</button>
                        </div>
                        <div className="">
                            <p className="p-1">FOLLOW US</p>
                            <button className="bi bi-facebook border bg-white"></button>
                            <button className="bi  bg-white border bi-twitter mx-2"></button>
                            <button className="bi bi-youtube border bg-white" ></button>
                        </div>
                    </div>
            </div>
              
        </div>
    )
}