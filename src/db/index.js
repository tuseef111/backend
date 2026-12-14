import mongoose from "mongoose";
import { DATABASE_NAME } from "./constants";




const connectDb=async()=>{
    try {
        await mongoose.connect(`${process.env.MONGO_URI}/${DATABASE_NAME}`,
            app.on('error', (error) => {
                console.error("Error:", error);
            })
             app.listen(process.env.PORT, () => {
                console.log(`Server is running on port ${process.env.PORT}`);
            })
        )
    }catch (error) {
        console.error("Error:", error);
        throw error;
    }
} 
