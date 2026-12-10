import { injectable } from "inversify";
import {Model} from "mongoose";
import User from './user.model.js';
import { RegisterInput,IUser } from "./user.interface.js";
@injectable()
export class UserService{
    private userModel:Model<IUser>=User;
   
    public async findByEmail(email:string){
        return this.userModel.findOne({email});
    }
    public async findByEmailWithPassword(email:string){
        return this.userModel.findOne({email}).select("+password");
        
    }
    public async createUser(data:RegisterInput){
        return this.userModel.create(data);
    }
}