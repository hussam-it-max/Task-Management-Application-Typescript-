import {Request,Response,NextFunction} from "express";
import jwt from "jsonwebtoken";
import { StatusCodes } from "http-status-codes";
import { AUTH_COOKIE_NAME } from "../config/cookie.js";
import {env} from "../config/env.js";


export const authenticate=(req:Request,res:Response,next:NextFunction):void=>{
    const token:unknown=req.cookies?.[AUTH_COOKIE_NAME];
    if(typeof token !=="string" || token==""){
        res.status(StatusCodes.UNAUTHORIZED).json({message:"pleas login"});
        return;
    }
    try{
        const secret=env.JWT_SECRET;
  
        const payload=jwt.verify(token,secret);
        if(typeof payload ==="string" || typeof payload.sub!=="string"){
            res.status(StatusCodes.UNAUTHORIZED).json({message:"authentication is required ,pleas log in to continue"});
            return;
        }
        req.userId=payload.sub;
        next();



    }
    catch{
        res.status(StatusCodes.UNAUTHORIZED).json({message:"authentication is required ,pleas log in to continue"});
    }



}