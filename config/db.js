import { Pool } from "pg";
import dotenv from 'dotenv'
dotenv.config();
//enter your creadentials
export const pool = new Pool({
  host: process.env.HOST,
  port: process.env.DB_PORT,
  user: process.env.USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DATABASE_NAME,
});

export const testDbConnection = async () => {
  try {
    const res = await pool.query("SELECT NOW()");
    console.log(" Postgres connected at:", res.rows[0].now);
  } catch (error) {
    console.error(" Postgres connection failed:", error);
  }
};

// CREATEA TBALE OF USERS 
export const createUserTable = async () => {
  const query = `
          CREATE TABLE IF NOT EXISTS users (
            user_id SERIAL PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            email VARCHAR(150) UNIQUE NOT NULL,
            password TEXT NOT NULL,
            ceated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP  
          );
  `;
    try {
      await pool.query(query);
      console.log("User table is ready ")
    } catch (error) {
      console.error("Something wrong in creating table : ",error);
    }

}

