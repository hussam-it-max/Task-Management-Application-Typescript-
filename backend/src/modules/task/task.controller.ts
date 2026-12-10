import {Request,Response} from 'express';
import { injectable,inject } from 'inversify';
import { TaskProvider } from './task.provider.js';
import {UpdateTaskInput} from "./task.interface.js";
import {matchedData} from "express-validator";
import {CreateTaskInput} from "./task.interface.js";
import { StatusCodes } from 'http-status-codes';

@injectable()
export class TaskController{
    constructor(@inject(TaskProvider) private taskProvider: TaskProvider){} 
    
    public async  createTask(req:Request,res:Response):Promise<void>{
        try{
            const ownerId=req.userId;
            if(!ownerId){
                res.status(StatusCodes.UNAUTHORIZED).json({message:"Please log in"});
                return;
            }

            const taskData: CreateTaskInput = matchedData(req);
            const task = await this.taskProvider.createTask(taskData,ownerId);
            res.status(201).json(task);

        }
        catch(error){  
            res.status(500).json({message:'Internal Server Error',
                error});     
}

}
public async getAllTasks(req:Request,res:Response):Promise<void>{
    try{
         const ownerId=req.userId;
            if(!ownerId){
                res.status(StatusCodes.UNAUTHORIZED).json({message:"Please log in"});
                return;
            }
        const {limit=10,page=1,order='asc',status,priority}=matchedData(req);
        const paginatedTasks = await this.taskProvider.getAllTasks({
            limit,page,order,status,priority
        },ownerId);

        res.status(StatusCodes.OK).json(paginatedTasks);
    }
    catch(error){
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({message:'Internal Server Error',error});
    }
}
public async getTaskById(req:Request,res:Response):Promise<void>{
    try{
        const ownerId=req.userId;
            if(!ownerId){
                res.status(StatusCodes.UNAUTHORIZED).json({message:"Please log in"});
                return;
            }
       const {id}=matchedData(req);
        const task=await this.taskProvider.getTaskById(id,ownerId);
        if(!task){
            res.status(StatusCodes.NOT_FOUND).json({message:'Task not found'});
            return;
        }
        res.status(StatusCodes.OK).json(task);
         
    }
    catch(error){
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({message:'Internal Server Error',error});
    }
}
public async updateTask(req:Request,res:Response):Promise<void>{
    try{
        const ownerId=req.userId;
            if(!ownerId){
                res.status(StatusCodes.UNAUTHORIZED).json({message:"Please log in"});
                return;
            }
        const taskData:UpdateTaskInput=matchedData(req);
        if(!taskData._id){
            res.status(StatusCodes.BAD_REQUEST).json({message:"this task is not vaild"});
            return;
        }
        const task=await this.taskProvider.updateTask(taskData,ownerId);
        if(!task){
            res.status(StatusCodes.NOT_FOUND).json({message:'Task not found'});
            return;
        }
        res.status(StatusCodes.OK).json(task);
    }  
    catch(error){   
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({message:'Internal Server Error',error});
    }
}} 




