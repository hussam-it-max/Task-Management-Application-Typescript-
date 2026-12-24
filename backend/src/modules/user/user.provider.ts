import {inject,injectable} from "inversify";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { StatusCodes } from "http-status-codes";
import { UserService } from "./user.service.js";
import { RegisterInput,SafeUser ,LoginInput, IUser} from "./user.interface.js";
import { AppError } from "../../errors/app-error.js";
import { STATUS_CODES } from "node:http";
dotenv.config(); 


const SALT_ROUNDS=12;
@injectable()
export class UserProvider{
    constructor(@inject(UserService) private userService:UserService){}

    private generateToken(userId:string):string{
        const secret=process.env.JWT_SECRET;
        if (!secret) {
      throw new Error("JWT_SECRET is not defined");
    }
        return jwt.sign({sub:userId},secret,{expiresIn:"1d"});
    }

public async register(data:RegisterInput):Promise<{user:SafeUser,token:string}>{
    const email=data.email.toLowerCase();
    
    const existingUser=await this.userService.findByEmail(email);
    if(existingUser){
        throw new AppError(StatusCodes.CONFLICT,"Email is already registered");
    }
    const hashedPassword=await bcrypt.hash(data.password,SALT_ROUNDS);
    const user=await this.userService.createUser({username:data.username.trim(),email,password:hashedPassword});
    const token=this.generateToken(user._id.toString());
    return { user: user.toJSON() as SafeUser, token };
    
}
public async login(data:LoginInput):Promise<{user:SafeUser,token:string}>{
    const {email,password}=data;
    const user=await this.userService.findByEmailWithPassword(email);
    if(!user){
        throw new AppError(StatusCodes.UNAUTHORIZED,"Invalid email or password");
    }
    const isPasswordCorrect=await bcrypt.compare(data.password,user.password);
    if(!isPasswordCorrect){
        throw new AppError(StatusCodes.UNAUTHORIZED,"Invalid email or password");
    }
    const token=this.generateToken(user._id.toString());
    return({user:user.toJSON() as SafeUser,token});
}
public async getCurrentUser(id:string):Promise<SafeUser>{
    const user=await this.userService.findById(id);
    if(!user){
        throw new AppError(StatusCodes.UNAUTHORIZED,"pleas log in")
    }
    return user.toJSON() as SafeUser;

}


}