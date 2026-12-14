import mongoose from "mongoose";
import { DATABASE_NAME } from "./constants";



const connectDb=async()=>{
    try {
        await mongoose.connect(`${process.env.MONGO_URI}/${DATABASE_NAME}`,

        )
    }catch (error) {
        console.error("Error:", error);
        process.exit(1);
    }
} 
