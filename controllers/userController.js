const express=require("express")
const bcrypt=require("bcrypt")
const nodemailer=require("nodemailer")
const User=require("../models/userModel")
const jwt=require("jsonwebtoken")

exports.signinUser=async (req,res)=>{
    try {
        const {email,password}=req.body
        if(!email||!password){
            return res.status(400).json({Msg:"email and Password Must Required"})
        }
        const salt=await bcrypt.genSalt(10)
        const hashedpassword= await bcrypt.hash(password,salt)
       const user=new User({
        email,
        password:hashedpassword
       })
       await user.save()
        res.status(200).json({Msg:"USer signin successfully "})
    } catch (error) {
        res.status(500).json({error:error.message})
    }
}

exports.loginUser=async (req,res)=>{
    try {
        const {email,password}=req.body
        if(!email||!password){
              return res.status(400).json({Msg:"email and Password Must Required"})
        }
        let user=await User.findOne({email})
        if(!user){
            return res.status(404).json({Msg:"User Not Found"})
        }
        const isMatch=await bcrypt.compare(password,user.password)
        if(!isMatch){
            return res.status(404).json({Msg:"Please Enter Valid Password"})
        }
        res.status(200).json({Msg:"Login Successfull"})
    } catch (error) {
        res.status(500).json({error:error.message})
    }
}

exports.forgotpassword=async (req,res)=>{
    try {
        const {email}=req.body
       const user=await User.findOne({email})
        if(!user){
           return   res.status(404).json({Msg:"User Not Found"})
        }
        const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"15m"})
        res.status(200).json({token})
    } catch (error) {
        res.status(500).json({error:error.message})
    }
}

exports.resetPass=async (req,res)=>{
    try {
        const token=req.params.token
        const {password}=req.body
        const decode=jwt.verify(token,process.env.JWT_SECRET)
        if(!password){
            return res.status(404).json({Msg:"Enter password"})
        }
        const user=await User.findById(decode.id)
         const salt=await bcrypt.genSalt(10)
        const hashedpassword=await bcrypt.hash(password,salt)
       user.password=hashedpassword
       await user.save()
       res.status(200).json({Msg:"Password Reset Successfully"})
    } catch (error) {
        res.status(500).json({error:error.message})
    }
}