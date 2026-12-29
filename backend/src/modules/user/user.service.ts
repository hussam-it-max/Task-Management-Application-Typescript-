import { injectable } from "inversify";
import {Model} from "mongoose";
import User from './user.model.js';
import { RegisterInput,IUser } from "./user.interface.js";
import { HydratedDocument } from "mongoose";
import { SafeUser } from "./user.interface.js";
@injectable()
export class UserService{
    private userModel:Model<IUser>=User;
   
    public async findByEmail(email:string): Promise<HydratedDocument<IUser>| null >{
        return this.userModel.findOne({email});
    }
    public async findByEmailWithPassword(email:string):Promise<HydratedDocument<IUser>| null>{
        return this.userModel.findOne({email}).select("+password");
        
    }
    public async createUser(data:RegisterInput):Promise<HydratedDocument<IUser>>{
        return this.userModel.create(data);
    }
    public async findById(userId:string):Promise<HydratedDocument<IUser>|null>{
        return this.userModel.findById(userId);
    }
}