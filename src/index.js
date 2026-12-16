import dns from "node:dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

import connectDb from "./db/index.js";


import dotenv from "dotenv";

dotenv.config({
    path: "./.env"
});


connectDb()










// const connectDb=async()=>{
//     try {
//         await mongoose.connect(`${process.env.MONGO_URI}/${DATABASE_NAME}`,

//         )
//     }catch (error) {
//         console.error("Error:", error);
//         process.exit(1);
//     }
// } 
