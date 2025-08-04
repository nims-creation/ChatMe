import mongoose from "mongoose";

const db = async () => {
    try{
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("Connected to the database successfully");
        
    }catch(err){
        console.log(`Error connecting to the database: ${err.message}`);
        
    }
}
export default db;