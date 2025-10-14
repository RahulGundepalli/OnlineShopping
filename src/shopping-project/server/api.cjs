    const express = require("express");
    const cors = require("cors");
    const mongoClient = require("mongodb").MongoClient;

    // // sent msg to email:

       const nodemailer = require("nodemailer");
       const crypto = require("crypto");

      

  //  "api": "node src/shopping-project/server/api.cjs"

    const app = express();
    app.use(cors());
    app.use(express.json());
    app.use(express.urlencoded({extended:true}));








// const mongoUrl = "mongodb://localhost:27017/mydb";

const mongoUrl = process.env.MONGODB_URI || "mongodb://localhost:27017/mydb";
const dbName = "shopping-project";



// ================================================================




// Email transporter configuration
// const transporter = nodemailer.createTransport({
//   service: "gmail",
//   auth: {
//     user: "rahulrock950518@gmail.com", // Replace with your email
//     pass: "dwhlfvdkrcqugpey",    // Replace with your app password
//   },
// });

// ==========================================================


const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});











// =========================================
// Test email connection
// transporter.verify(function (error, success) {
//   if (error) {
//     console.log(" Email transporter error:", error);
//   } else {
//     console.log(" Email transporter is ready to send messages");
//   }
// });

// FORGOT PASSWORD - Send OTP to email
app.post("/forgot-password", (req, res) => {
  const { email } = req.body;

  if (!email) {
    res.status(400).send({ message: "Email is required" });
    return;
  }

  mongoClient.connect(mongoUrl)
    .then(clientObj => {
      const db = clientObj.db("shopping-project");

      db.collection("logindetails").findOne({ Email: email }).then(user => {
        if (!user) {
          res.status(404).send({ message: "Email not registered" });
          return;
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const expiresAt = Date.now() + 10 * 60 * 1000;

        db.collection("passwordReset").updateOne(
          { email: email },
          { $set: { otp:otp, expiresAt:expiresAt, userId: user.UserId } },
          { upsert: true }
        ).then(() => {

          const mailOptions = {
            from: "rahulrock950518@gmail.com",
            to: email,
            subject: "Password Reset OTP - OnlineShopping",
            html: `
              <div style="font-family: Arial; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
                <h2 style="color:#333;text-align:center;">Password Reset Request</h2>
                <p>Hello ${user.UserName},</p>
                <p>Your OTP is:</p>
                <h1 style="text-align:center; color:#ff6b00; letter-spacing: 5px;">${otp}</h1>
                <p>This OTP expires in 10 minutes.</p>
              </div>
            `
          };

          transporter.sendMail(mailOptions).then(() => {
            console.log(`OTP sent to ${email}: ${otp}`);
            res.send({ success: true, message: "OTP sent to your email address" });
          }).catch(err => {
            console.error("Email error:", err);
            res.status(500).send({ message: "Failed to send email" });
          });

        });
      });
    })
    .catch(err => {
      console.error("Error in forgot-password:", err);
      res.status(500).send({ message: "Server error" });
    });
});







// VERIFY OTP
app.post("/verify-reset-otp", (req, res) => {
  const { email, otp } = req.body;

  if (!email || !otp) {
    res.status(400).send({ message: "Email and OTP are required" });
    return;
  }

  mongoClient.connect(mongoUrl)
    .then(clientObj => {
      const db = clientObj.db("shopping-project");

      db.collection("passwordReset").findOne({ email: email }).then(record => {
        if (!record) {
          res.status(400).send({ message: "OTP not found or expired" });
          return;
        }

        if (record.otp !== otp) {
          res.status(400).send({ message: "Invalid OTP" });
          return;
        }

        if (Date.now() > record.expiresAt) {
          db.collection("passwordReset").deleteOne({ email: email });
          res.status(400).send({ message: "OTP has expired" });
          return;
        }

        res.send({ message: "OTP verified successfully" });
      });
    })
    .catch(err => {
      console.error("Error in verify-reset-otp:", err);
      res.status(500).send({ message: "Server error" });
    });
});


// RESET PASSWORD
app.post("/reset-password", (req, res) => {
  const { email, otp, newPassword } = req.body;

  if (!email || !otp || !newPassword) {
    res.status(400).send({ message: "All fields are required" });
    return;
  }

  if (newPassword.length < 6) {
    res.status(400).send({ message: "Password must be at least 6 characters" });
    return;
  }

  mongoClient.connect(mongoUrl)
    .then(clientObj => {
      const db = clientObj.db("shopping-project");

      db.collection("passwordReset").findOne({ email: email }).then(record => {
        if (!record) {
          res.status(400).send({ message: "OTP not found or expired" });
          return;
        }

        if (record.otp !== otp) {
          res.status(400).send({ message: "Invalid OTP" });
          return;
        }

        if (Date.now() > record.expiresAt) {
          db.collection("passwordReset").deleteOne({ email: email });
          res.status(400).send({ message: "OTP has expired" });
          return;
        }

        db.collection("logindetails").updateOne(
          { Email: email },
          { $set: { Password: newPassword } }
        ).then(result => {
          if (result.modifiedCount === 0) {
            res.status(404).send({ message: "User not found" });
            return;
          }

          db.collection("passwordReset").deleteOne({ email: email });
          res.send({ message: "Password reset successfully" });
        });
      });
    })
    .catch(err => {
      console.error("Error in reset-password:", err);
      res.status(500).send({ message: "Server error" });
    });
});









// ======================================================================
    app.get("/get-products",(req,res)=>{

        mongoClient.connect(mongoUrl).then(clientObj=>{
            var database = clientObj.db("shopping-project");
            database.collection("products").find({}).toArray().then(document=>{
                res.send(document);
                res.end();
            });
        })
    });



    app.get("/get-menfashion-jeans",(req,res)=>{
    
         mongoClient.connect(mongoUrl).then(clientObj=>{
            var database = clientObj.db("shopping-project");

            database.collection("menfash").find({}).toArray().then(document=>{
                res.send(document);
                res.end();
            })
        })
    })



    app.get("/get-menfashion-cloths",(req,res)=>{
        

         mongoClient.connect(mongoUrl).then(clientObj=>{
            var database = clientObj.db("shopping-project");

            database.collection("menfashCloths").find({}).toArray().then(document=>{
                res.send(document);
                res.end();
            })
        })

    })



    app.get("/get-menfashion-Tshirts",(req,res)=>{

         mongoClient.connect(mongoUrl).then(clientObj=>{
            var database = clientObj.db("shopping-project");

            database.collection("menfashTshirts").find({}).toArray().then(document=>{
                res.send(document);
                res.end();
            })
        })
    })


app.get("/get-menfashion-product-images", (req, res)=>{

    const pid = parseInt(req.params.productId);

    mongoClient.connect(mongoUrl).then(clientObj=>{
        var database = clientObj.db("shopping-project");

        database.collection("menfashCloths").find({}).toArray().then(document=>{

            res.send(document);
            res.end();
        })

    })
})


 
app.get("/get-menfashion-jeans-product-view",(req,res)=>{
    mongoClient.connect(mongoUrl).then(clientObj=>{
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


    mongoClient.connect(mongoUrl).then(clientObj => {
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

            mongoClient.connect(mongoUrl).then(clientObj=>{
                var database = clientObj.db("shopping-project");
                database.collection("homePage").find({}).toArray().then(document=>{
                    res.send(document);
                    res.end();
                })
            })

        })



        app.get("/get-users",(req,res)=>{
            mongoClient.connect(mongoUrl).then(clientObj=>{

                var database = clientObj.db("shopping-project");
                database.collection("logindetails").find({}).toArray().then(document =>{
                    res.send(document);
                    res.end();
                })
            })
        })
// /products/category/:category

        app.get('/products/category/:category',(req,res)=>{

            mongoClient.connect(mongoUrl).then(clientObj=>{
                var database = clientObj.db('shopping-project');
                database.collection('allCategories').find({}).toArray().then(document=>{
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

    mongoClient.connect(mongoUrl)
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
    const { Email, Password } = req.body;

    mongoClient.connect(mongoUrl)
        .then(clientObj => {
            const database = clientObj.db('shopping-project');

            database.collection('logindetails')
                .findOne({ Email: Email, Password: Password })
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


    



   app.get("/filterProducts",(req,res)=>{

    const {q} = req.query;

    mongoClient.connect(mongoUrl).then(clientObj=>{

        const database = clientObj.db("shopping-project");
        database.collection("searchAllProducts").find({
                                                     $or:[
                                                        {title:{$regex:q,$options:"i"}},
                                                        {brand:{$regex:q,$options:"i"}},
                                                        {category: { $regex: q, $options: "i" }},
                                                        { tags: { $regex: q, $options: "i" } }
                                                     ]
        }).toArray().then(document=>{
            res.send(document);
            res.end();
        })

    })



   })


const port = process.env.PORT || 5231;
app.listen(port,()=>{
  console.log(`server started succesfully on port ${port}`)
})
        

    // app.listen(5231);
    // // console.log("server started succesfully on port http://127.0.0.1:5231");

    // // app.listen(process.env.PORT || 5231);
    // console.log("server started succesfully on port http://127.0.0.1:5231");

