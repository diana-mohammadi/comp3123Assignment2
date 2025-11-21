import 'dotenv/config';
import express from 'express';
import cors from 'cors';   
import userRouter from './routes/user.router.js';
import employeeRouter from './routes/employee.routes.js';
import { connectDatabase } from './db.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename)
const app=express()
app.use(cors({
  origin: '*',         
}));

//parse incoming json requests
app.use(express.json())
// serve uploaded profile pictures
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

//user routes:
app.use('/api/v1/user', userRouter);
//employee routes:
app.use('/api/v1/emp', employeeRouter);

//server port from environmental variable or 5000
const SERVER_PORT = process.env.PORT || 5000;

async function start() {
  try {
    //connect to db
    await connectDatabase(process.env.MONGODB_URI);
    app.listen(SERVER_PORT, () => {
      console.log(`Server running at http://localhost:${SERVER_PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err?.message || err);
    process.exit(1);
  }
};
//initialize the app

start();

