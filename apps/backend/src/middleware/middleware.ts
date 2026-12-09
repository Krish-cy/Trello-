import type { Request,Response,NextFunction } from "express";
import jwt, { type JwtPayload } from 'jsonwebtoken';
import { error } from "node:console";

if(!process.env.JWT_SECRET){
    throw error("token invalid");
}
const JWT_SECRET=process.env.JWT_SECRET;

export function middleware(req:Request,res:Response,next:NextFunction){
    const token=req.headers.authorization;
    if(!token){
        return res.status(403).json({
            success:false,
            message:"Token not found!!"
        })
    }
    const tokenafterbearer=token.split(" ")[1] as string;
    try{
        const decode=jwt.verify(tokenafterbearer,JWT_SECRET) as JwtPayload;
        if(!decode){
            return res.status(402).json({
                success:false,
                message:"unauthorized!!"
            })
        }
        next();
    }catch(error){
        return res.status(500).json({
            success:false,
            message:"Internal server error"
        })
    }
}