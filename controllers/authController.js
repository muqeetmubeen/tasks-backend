import prisma from "../config/db.js";
import {compareSync, hashSync} from 'bcrypt'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv';
dotenv.config()


export const RegisterController = async(req,res)=>{
    try {
        const {name,email,password} = req.body;


        if(!name || !email || !password){
            return res.status(400).json({message:"All fields are required"});
             }
         
        const  userExists = await prisma.user.findFirst({
            where:{
                email:email
            }
          })

           if(userExists){
            return res.status(400).json({message:"user all ready exists"})
           }
           const hashPassword = await hashSync(password,10)


         const user = await prisma.user.create({
            data:{
                name,
                email,
                password:hashPassword
            }
         })
         
         res.status(201).json({message:"User created successfully",user})
    } catch (error) {
        console.log(error);
        return res.status(500).json({message:"Internal Server Error"})
    }
}

export const LoginController = async(req,res)=>{
    

    try {
        const {email,password} = req.body;
        

        if(!email || !password){
        return res.status(400).json({message:"All fields are required"});
        }
             
        const user = await prisma.user.findFirst({
            where:{email:email}
        })
        

        if(!user){
            return res.status(404).json({message:"User not found"})
        }
        
         

        const isPasswordValid = await compareSync(password,user.password);

        if(!isPasswordValid){
            return res.status(400).json({message:"Invalid password"})
        }
        
        


    const token = await jwt.sign({id:user.id},process.env.JWT_SECRET,{expiresIn:'1d'})

        return res.status(200).json({message:"User Login Successfully",token,user}) 

    } catch (error) {
      
      return res.status(500).json({message:"Internal Server Error"})       
    }
}