import {Table} from '../../controlled-componnts/grid';
export function CustomeComponent(){

    return(
        <div>
        <h1>Register Here</h1>

        <Table sorting={true} layout='grid'  caption="Cricket Team Players" fields={["FirstName","LastName", "Team", "Sold", "Runs"]} 
        
        data={
            [
                {
                    FirstName:'Virat',LastName:'Kohli',Team:'RCB',Sold:'4.6',Runs:'25000'  
                    
                 },
                
            ]
                    
             }
             
             />

             <h2>IPL Points Table</h2>
            <Table layout='card' caption="Playoff's Table" fields={['TEAM', 'WON', 'LOST', 'NRR', 'PTS']} 
            
            data={
                [
                    {
                        Team:'MI', Won:2, Lost:1, NRR:0.56, PTS:4
                    }
               ]
                } />    

        </div>
    )
}