import express from "express";
import dotenv from "dotenv"
import mongoose from "mongoose";
import cors from "cors";

import taskRoute from "../Backend/routes/task.routes.js"
import userRoute from "../Backend/routes/user.route.js"


const app = express();

dotenv.config();


const PORT=process.env.PORT ||4002;
const DB_URI=process.env.MONGODB_URI;

// middleware
app.use(express.json());
app.use(cors({
  origin:process.env.FRONTEND_URI,
  credentials:true,
  methods:"GET,POST,PUT,DELETE",
  allowedHeaders:["Content-Type","Authorization"]
}))

//Database connection code
try {
 await mongoose.connect(DB_URI)
    console.log("connected to MongoDB")
} catch (error) {
  console.log(error)  
}

//routes
app.use("/task",taskRoute);
app.use("/user",userRoute);


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
