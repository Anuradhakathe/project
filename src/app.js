
const mongoose = require("mongoose");
mongoose
  .connect("mongodb://127.0.0.1:27017/cdac2025")
    .then(() => console.log("Connected!"));
  
const Schema = mongoose.Schema;
const BlogPost = new Schema({

  name: String,
  email: String,
  password: String,
});
const MyModel = mongoose.model("users", BlogPost);

const express = require("express");
//const { name } = require("ejs");
const app = express();

app.use(express.urlencoded());

app.get("/register", (req, res) => {
  res.render("register.ejs");
});

app.get("/login", (req, res) => {
  res.render("login.ejs");
});


app.get("/users",async (req, res) => {
    try {
        const result = await MyModel.find();
        res.render("users.ejs", {
            "data":result
        })
    } catch (err) {
        res.send("Error " + err); 
    }
 // res.render("users.ejs");
});
app.post("/registeraction", async (req, res) => {
    try {
        let record = new MyModel(req.body);
        await record.save();
        res.redirect("/users");
    }
    catch (error) {
        res.send("error: " + error)
    }
});

app.listen(3000);

// const mongoose = require('mongoose');

// mongoose.connect('mongodb://127.0.0.1:27017/cdac2025')
//   .then(() => console.log('Connected!'));

//   const Schema = mongoose.Schema;

// const BlogPost = new Schema({
//   name: String,
//   email: String,
//   password: String,
// });

// const MyModel = mongoose.model('users', BlockList);

// const express = require("express");
// const { BlockList } = require('net');
// const app = express();
// app.get('/register', (request,response) => {
//     response.render('register.ejs');
// });

// app.get('/login', (request,response) => {
//     response.render('login.ejs');
// });

// app.get('/users', async (request,response) => {
//     //response.render('users.ejs');
//     try {
//         const result = await MyModel.find();
//         response.render("users.ejs",{"data":result})
//     } catch (error) {
//         response.send("error: "+error);
//     }
// });
// app.listen(3000);