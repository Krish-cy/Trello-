import express from 'express';
const route=express.Router();



route.post("/signup",async(req,res)=>{
    
    try{

    }catch(error){
        return res.status(500).json({
            success:false,
            message:"Server Error"
        })
    }
})