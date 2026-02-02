import express from 'express'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import dotenv from 'dotenv';
import { testDbConnection,createUserTable } from '../config/db.js';
import authRoutes from "../routes/auth.routes.js";

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors(
{    origin:"http://localhost:3000",
    creadentials:true}
));

dotenv.config();

const PORT = process.env.PORT;

app.use("/auth",authRoutes)

async function startServer() {
        try {
            await testDbConnection();
            await createUserTable();

            app.listen(PORT,()=>{
                console.log("server running at PORT :" ,PORT);
            })
        } catch (error) {
            console.error("problem in starting server :",error);
        }
}

startServer();
