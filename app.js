require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const bookRoutes = require("./routes/bookRoutes");

const app = express();
app.use(express.json());
app.use(express.urlencoded());

const  PORT = process.env.PORT || 3000;

const connectDB = async () => {
  try{
  await mongoose.connect(process.env.DB_URL);
  console.log("DB Connected");
}catch(error){
  console.log("DB Connected faild");
}};

connectDB();

app.use("/api", bookRoutes);
// use .env file instead fixed port 
app.listen(PORT, () =>{
   console.log(`Library Server Running on ${PORT}`);
})