import express from 'express';
import { auth_valid } from '../validation/authValid';
const route=express.Router();



route.post("/create-board",async(req,res)=>{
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

route.get("/board",async(req,res)=>{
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

route.delete("/board",async(req,res)=>{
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


route.put("/board",async(req,res)=>{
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