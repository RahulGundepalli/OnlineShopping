// import { insert } from "formik"node n.js


class demo{

    constructor(database){

        this.database=database;
        console.log(`successfully connected with ${this.database} database `)
    }

    insert(){
        console.log(`data successfully inserted into ${this.database}`);
    }

    delete(){
        console.log(`data Deleted succesfully from ${this.database}`);
    }

}


let oracle = new demo("MySQL");

oracle.insert("MySQL");
oracle.delete("MySQL");

