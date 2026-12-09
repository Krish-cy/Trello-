import express from 'express';
import { auth_valid } from '../validation/authValid';
const route=express.Router();



route.post("/create-section",async(req,res)=>{
    const main=auth_valid.safeParse(req.body)
    if(!main.success){
        return res.status(402).json({
            success:false,
            message:"Please check the inputs"
        })
    }
    const {email,password}=main.data;
    try{
        
    

    }catch(error){
        return res.status(500).json({
            success:false,
            message:"Server Error"
        })
    }
})

route.get("/section",async(req,res)=>{
    const main=auth_valid.safeParse(req.body);
    if(!main.success){
        return res.status(402).json({
            success:false,
            message:"Please check the inputs"
        })
    }
    const {email,password}=main.data;
    try{
    

    }catch(error){
        return res.status(500).json({
            success:false,
            message:"Server Error"
        })
    }
})

route.delete("/section",async(req,res)=>{
    const main=auth_valid.safeParse(req.body);
    if(!main.success){
        return res.status(402).json({
            success:false,
            message:"Please check the inputs"
        })
    }
    const {email,password}=main.data;
    try{
    

    }catch(error){
        return res.status(500).json({
            success:false,
            message:"Server Error"
        })
    }
})


route.put("/section ",async(req,res)=>{
    const main=auth_valid.safeParse(req.body);
    if(!main.success){
        return res.status(402).json({
            success:false,
            message:"Please check the inputs"
        })
    }
    const {email,password}=main.data;
    try{
    

    }catch(error){
        return res.status(500).json({
            success:false,
            message:"Server Error"
        })
    }
})