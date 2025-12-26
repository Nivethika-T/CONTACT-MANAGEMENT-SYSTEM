import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import contactroutes from './routes/contactroutes.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.use('/contact', contactroutes)

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log('MONGODB connected');
    app.listen(5000, ()=>console.log('Server running on PORT 5000'));
})

.catch((err)=>console.log(err));