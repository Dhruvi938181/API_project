const express = require("express");
const app = express();
const db=require('./config/db');
const router = require("./authRoute/authRoute");
const cors=require('cors')
app.use(express.json())
app.use(cors())
app.use(express.urlencoded({ extended: true }))
app.use("/",router)
app.listen(7800, () => {
  console.log("Server running on port 5000");
});
