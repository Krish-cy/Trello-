import express from 'express';
import { auth_valid } from '../validation/authValid';
const route=express.Router();



route.post("/organiztion",async(req,res)=>{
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

route.get("/organization",async(req,res)=>{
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

route.delete("/organization",async(req,res)=>{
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


route.put("/organization",async(req,res)=>{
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