import { Navbar } from "../../controlled-componnts/Navbar"
export function Dem(){
    return(
        <div>
            <header>
                <Navbar singnin={false} brandName="Shopper." theme="bg-dark text-white" sin="SinIn" MenuItems={["Home","Contact","Service","Docs"]}></Navbar>
            </header>
        </div>
    )
}