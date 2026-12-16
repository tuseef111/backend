import mongoose from "mongoose";
import { DATABASE_NAME } from "../constants.js";
import express from "express";


const app=express();

const connectDb=async()=>{
    try {
        const connectionInstance=await mongoose.connect(`${process.env.MONGO_URI}/${DATABASE_NAME}`);
        console.log("Database connected successfully");
       // console.log("connectionsInstance",connectionInstance);
    }catch (error) {
        console.error("Error:", error);
        process.exit(1);
    }
} 

export default connectDb;



