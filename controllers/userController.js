const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.userlogin=async(req,res,next)=>{
    try{
        const{email,password}=req.body;
        const userData = await User.findOne({email});
         
        if(!userData){
            return res.status(404).json({
                message:"user not found"
            })
        }
        const isMatch = await bcrypt.compare(password, userData.password);
        if(!isMatch){
            return res.status(400).json({
                message:"incorrect passwoard"
            })
        }

        const token = jwt.sign(
            {
                id:userData._id.toString(),
                role:userData.role
            },
            process.env.JWT_SECRET,{
                expiresIn:'1d'
            });

            res.cookie('token', token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 24 * 60 * 60 * 1000 // 1 day
            });

        res.status(200).json({
            message:"login successful",
            userData,
            token
        })




    }catch(err){
        next(err);
    }



}




exports.usersignup=async(req,res,next)=>{
    try{
        const {email,password} = req.body;
        const user=await User.findOne({email});
        if(user){
            return res.status(401).json({
                message:"user already exist"
            })
        }
        const hashedPassword = await bcrypt.hash(password,10);
        const newData=await User.create({
            email,
            password: hashedPassword
        });
        res.status(201).json({
            message:"User created successfully",
            user : {
                id:newData._id,
                email:newData.email
            }
        });

    }catch(err){
        next(err);
    }



}
