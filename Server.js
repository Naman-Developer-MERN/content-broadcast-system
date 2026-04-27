const express = require('express');
const dotenv = require('dotenv');
const pool = require('./src/config/db.js');

const authRoutes = require("./src/routes/authroutes.js");
const contentRoutes = require("./src/routes/contentroutes");

dotenv.config();
const app = express();
app.use(express.json());
app.use("/auth", authRoutes);
app.use("/content", contentRoutes);

const port = process.env.PORT;

pool.connect()
      .then( () => console.log("db connected"))
      .catch(err => console.log(err)); 

app.listen(port, ()=>{
      console.log(`server running on port ${port}`);
});


