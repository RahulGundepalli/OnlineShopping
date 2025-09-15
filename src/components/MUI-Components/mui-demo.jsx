
import { TextField, Button } from "@mui/material"
import { useState } from "react"

export function MUIDemo(){

    const [uname, setUname] = useState('');

    function handleNameChange(e){
        setUname(e.target.value);
    }

    return(
        <div className="container-fluid">
           
            <h2>Bootstrap</h2>
            <div className="mt-2 w-25">
                <label className="form-label">User Name</label>
                <div>
                    <input type="text" placeholder="Your name" className="form-control"/>
                </div>
                <div className="mt-3">
                    <button className="btn btn-primary w-100">Submit</button>
                </div>
            </div>


            <h2>MUI</h2>
            <div className="mt-2 w-25">
                <div>
                    <TextField  onChange={handleNameChange} className="w-100" label="Your" variant="standard" ></TextField>
                </div>
                <div className="mt-4">
                    <Button variant="contained" color="primary" className="w-100" > Submit </Button>
                </div>
            </div>
            <div className="mt-4">
                <h3>Hello ! {uname} </h3>
            </div>
        </div>
    )
}