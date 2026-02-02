import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken';
import { pool } from '../config/db.js';
import dotenv from 'dotenv';

dotenv.config();

const cookieOptions = {
    httpOnly:true,
    secure : process.env.NODE_ENV === 'production',
    sameSite: 'Strict',
    maxAge : 15 *24 *60 *60 *1000
}

const generateToken = (id) => {
    return jwt.sign({id},process.env.JWT_SECRET,{
        expiresIn : '20d'
    })
}

export const signup = async (req,res) =>{
           try {
            const {name,email,password} = req.body;
            const checkQuery = `SELECT * FROM users WHERE EMAIL = $1`
            const userExists = await pool.query(checkQuery,[email]);
                if(userExists.rowCount > 0){
                    return res.status(400).json({message : "User already exists "})}
            
            const hashedPassword = await bcrypt.hash(password,10);
            const newUserQuery = `INSERT INTO users (name,email,password) VALUES ($1,$2,$3) RETURNING user_id,name,email`
            const newUser = await pool.query(newUserQuery,[name,email,hashedPassword]);

            const token = generateToken(newUser.rows[0].user_id);
            res.cookie('token',token ,cookieOptions);
             res.status(201).json({
                success:true,
                message : "User is created sucessfully ",
                data :{
                        id : newUser.rows[0].user_id,
                        name : newUser.rows[0].name ,
                        email : newUser.rows[0].email
                }
            })
           } catch (error) {
              console.error("Signup error:", error);
                    return res.status(500).json({
                      message: "Something went wrong while signing up",
                     });    
        }
            
}

export const login = async (req,res) => {
                try {
                    const {email,password} = req.body;
                    const checkQuery = `SELECT * FROM users WHERE EMAIL = $1`
                    const result = await pool.query(checkQuery,[email]);
                    if(result.rowCount === 0){
                            return res.status(401).json({message : "Invalid credentials given"});
                    }
                    const userData = result.rows[0];
                    console.log(userData)
                    const isValid = await bcrypt.compare(password,userData.password);

                    if (!isValid){
                        return res.status(400).json({message : "Invalid credentials given"})
                    }
                    const token = generateToken(userData.user_id);
                    res.cookie('token',token,cookieOptions);

                   return res.status(201).json({
                            success:true,
                            message : "User is loggin sucessfully ",
                            data :{
                                     id : userData.user_id,
                                     name : userData.name ,
                                     email : userDataa.email }})   
                } catch (error) {
                    console.error("Login error ",error);
                    return res.status(500).json({
                        message :"Something went wrong while login"
                    })
                }
}

export const logout = (req,res) => {
        try {
                res.cookie('token',"",{...cookieOptions,maxAge: 1});
                res.json({message : 'logged out sucessfully '})
        } catch (error) {
              console.error("Logout error ",error);
                    return res.status(500).json({
                        message :"Something went wrong while logout"
                    })
        }
}