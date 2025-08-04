import express from 'express';
import dotenv from 'dotenv';
import db from './database/db.js';
import authRouter from './Routes/authUser.js';  
import messageRouter from './Routes/messageRoutes.js';
import cookieParser from 'cookie-parser';

const app = express();
dotenv.config();

app.use(express.json());
app.use(cookieParser());
app.use("/api/auth",authRouter);
app.use('/api/messages',messageRouter);


app.get('/', (req, res) => {
    res.send('server is working properly');
});

const port = process.env.PORT || 8000;


app.listen(port, async ()=>{
    try {
        await db(); 
        console.log(`Server is running on port ${port}`);
    } catch (error) {
        console.error('Failed to connect to database:', error.message);
        process.exit(1);
    }
})
