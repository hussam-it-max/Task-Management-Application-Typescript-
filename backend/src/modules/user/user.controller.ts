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
            const loginData:LoginInput=matchedData(req);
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
    public getMe=async (req:Request,res:Response):Promise<void>=>{
        try{
        const userId=req.userId;
        if(!userId){
            res.status(StatusCodes.UNAUTHORIZED).json({message:"Please log in "});
            return;
        }
        const user=await this.userProvider.getCurrentUser(userId);
        res.status(StatusCodes.OK).json({user});
    }
    catch(error){
        if(error instanceof AppError){
            if(error.statusCode===StatusCodes.UNAUTHORIZED){
                res.clearCookie(AUTH_COOKIE_NAME,clearAuthCookieOptions);
            }
            res.status(error.statusCode).json({message:error.message});
            return;
        }
res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({MESSAGE:"something went wrong"});
    }
}
public getSession = async (req: Request, res: Response): Promise<void> => {
    res.set("Cache-Control", "no-store");
  if (!req.userId) {
    res.status(StatusCodes.OK).json({ user: null });
    return;
  }

  try {
    const user = await this.userProvider.getCurrentUser(req.userId);
    res.status(StatusCodes.OK).json({ user });
  } catch (error) {
    if (error instanceof AppError && error.statusCode === StatusCodes.UNAUTHORIZED) {
      // Valid token, but the user no longer exists
      res.clearCookie(AUTH_COOKIE_NAME, clearAuthCookieOptions);
      res.status(StatusCodes.OK).json({ user: null });
      return;
    }
    
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: "Something went wrong" });
  }
};

}