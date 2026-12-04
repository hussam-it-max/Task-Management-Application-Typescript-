import { injectable ,inject} from "inversify";
import {Request,Response} from "express";
import { UserProvider } from "./user.provider.js";
import { RegisterInput,LoginInput } from "./user.interface.js";
import { matchedData } from "express-validator";
import { AppError } from "../../errors/app-error.js";
import { StatusCodes } from "http-status-codes";
import { AUTH_COOKIE_NAME,authCookieOptions,clearAuthCookieOptions } from "../../config/cookie.js";


@injectable()
export class UserController{
    constructor(@inject(UserProvider) private userProvider:UserProvider){

    }
    public register=async(req:Request,res:Response):Promise<void>=>{
        try{
        const userData:RegisterInput=matchedData(req);
        const {user,token}=await this.userProvider.register(userData);
        res.cookie(AUTH_COOKIE_NAME,token,authCookieOptions);
        res.status(StatusCodes.CREATED).json({user});
        }
        catch(error){
            if(error instanceof AppError){
                res.status(error.statusCode).json({message:error.message});
                return ;
            }
            console.log(error);
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({message:"Somethimg went wromg"});
        }
    }
    public logIn=async(req:Request,res:Response):Promise<void>=>{
        try{
            const loginData:LoginInput=matchedData(req.body);
            const {user,token}=await this.userProvider.login(loginData);
            res.cookie(AUTH_COOKIE_NAME,token,authCookieOptions);
            res.status(StatusCodes.OK).json({user});
        }
        catch(error){
            if(error instanceof AppError){
                res.status(error.statusCode).json({message:error.message});
                return;
            }
            console.log(error);
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({message:"somthing went wrong"})
        }
        


    }
    public logOut=(req:Request,res:Response)=>{
        res.clearCookie(AUTH_COOKIE_NAME,clearAuthCookieOptions);
        res.status(StatusCodes.OK).json({message:"Logged out successfully"});
    }

}