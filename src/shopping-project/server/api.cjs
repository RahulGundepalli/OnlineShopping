    const express = require("express");
    const cors = require("cors");
const { data } = require("react-router-dom");
    const mongoClient = require("mongodb").MongoClient;

    const app = express();
    app.use(cors());
    app.use(express.json());
    app.use(express.urlencoded({extended:true}));



    app.get("/get-products",(req,res)=>{

        mongoClient.connect("mongodb://127.0.0.1:27017").then(clientObj=>{
            var database = clientObj.db("shopping-project");
            database.collection("products").find({}).toArray().then(document=>{
                res.send(document);
                res.end();
            });
        })
    });



    app.get("/get-menfashion-jeans",(req,res)=>{
    
         mongoClient.connect("mongodb://127.0.0.1:27017").then(clientObj=>{
            var database = clientObj.db("shopping-project");

            database.collection("menfash").find({}).toArray().then(document=>{
                res.send(document);
                res.end();
            })
        })
    })



    app.get("/get-menfashion-cloths",(req,res)=>{
        

         mongoClient.connect("mongodb://127.0.0.1:27017").then(clientObj=>{
            var database = clientObj.db("shopping-project");

            database.collection("menfashCloths").find({}).toArray().then(document=>{
                res.send(document);
                res.end();
            })
        })

    })



    app.get("/get-menfashion-Tshirts",(req,res)=>{

         mongoClient.connect("mongodb://127.0.0.1:27017").then(clientObj=>{
            var database = clientObj.db("shopping-project");

            database.collection("menfashTshirts").find({}).toArray().then(document=>{
                res.send(document);
                res.end();
            })
        })
    })


app.get("/get-menfashion-product-images", (req, res)=>{

    const pid = parseInt(req.params.productId);

    mongoClient.connect("mongodb://127.0.0.1:27017").then(clientObj=>{
        var database = clientObj.db("shopping-project");

        database.collection("menfashCloths").find({}).toArray().then(document=>{

            res.send(document);
            res.end();
        })

    })
})


 
app.get("/get-menfashion-jeans-product-view",(req,res)=>{
    mongoClient.connect("mongodb://127.0.0.1:27017").then(clientObj=>{
        var database = clientObj.db("shopping-project");
        database.collection("menfashZeens").find({}).toArray().then(document=>{
            res.send(document);
            res.end();
        })
    })
})


//----------------------

app.get("/get-product-details/:category/:productId", (req, res) => {
    const { category, productId } = req.params;
    const pid = parseInt(productId);  // assuming productId is a number

    let collectionName = "";
   if (category === "zeans") {
    collectionName = "menfashZeens";
} else if (category === "cloths") {
    collectionName = "menfashCloths";
}
else if(category==="tshirts"){
      collectionName="menfashTshirts";
}


else {
    return res.status(400).send({ error: "Invalid category!" });
}


    mongoClient.connect("mongodb://127.0.0.1:27017").then(clientObj => {
        const db = clientObj.db("shopping-project");

        db.collection(collectionName).findOne({ productId: pid }).then(document => {
            if (document) {
                res.send(document);
            } else {
                res.status(404).send({ error: "Product not found" });
            }
        });
    });
});






        app.get("/get-home-page-layout",(req,res)=>{

            mongoClient.connect('mongodb://127.0.0.1:27017').then(clientObj=>{
                var database = clientObj.db("shopping-project");
                database.collection("homePage").find({}).toArray().then(document=>{
                    res.send(document);
                    res.end();
                })
            })

        })



        app.get("/get-users",(req,res)=>{
            mongoClient.connect('mongodb://127.0.0.1:27017').then(clientObj=>{

                var database = clientObj.db("shopping-project");
                database.collection("logindetails").find({}).toArray().then(document =>{
                    res.send(document);
                    res.end();
                })
            })
        })
// /products/category/:category

        app.get('/products/category/:category',(req,res)=>{

            mongoClient.connect('mongodb://127.0.0.1:27017').then(clientObj=>{
                var database = clientObj.db('shopping-project');
                database.collection('allCategories').find({}).toArray(document=>{

                    res.send(document);
                    res.end();
                })
            })
        })




       

       app.post('/user-register', (req, res) => {
    const userReg = {
        UserId: req.body.UserId,
        UserName: req.body.UserName,
        Email: req.body.Email,
        Password: req.body.Password,
        Mobile: req.body.Mobile,
    };

    mongoClient.connect('mongodb://127.0.0.1:27017')
        .then(clientObj => {
            const database = clientObj.db('shopping-project');
            database.collection('logindetails').insertOne(userReg)
                .then(result => {
                    res.status(200).send({ message: "User registered successfully", userId: result.insertedId });
                })
                .catch(err => {
                    res.status(500).send({ error: "Failed to register user", details: err });
                });
        });
});


app.post('/user-login', (req, res) => {
    const { UserId, Password } = req.body;

    mongoClient.connect('mongodb://127.0.0.1:27017')
        .then(clientObj => {
            const database = clientObj.db('shopping-project');

            database.collection('logindetails')
                .findOne({ UserId: UserId, Password: Password })
                .then(user => {
                    if (user) {
                        res.status(200).send({ message: "Login successful", user: user });
                    } else {
                        res.status(401).send({ message: "Invalid UserId or Password" });
                    }
                })
                .catch(err => {
                    res.status(500).send({ error: "Login failed", details: err });
                });
        });
});


    
        

    app.listen(5231);
    console.log("server started succesfully on port http://127.0.0.1:5231");



