import Task from "./task.model.js";
import {ITask,UpdateTaskInput,filteringOptions,PaginatedTasks,NewTask} from "./task.interface.js";
import {Model} from "mongoose";
import {injectable} from "inversify";
import {HydratedDocument} from "mongoose";



@injectable()
export class TaskService{
    private taskModel: Model<ITask>=Task;
    public async createTask(taskDate:NewTask):Promise< HydratedDocument<ITask>>{
        const task=await new this.taskModel(taskDate).save();
        return task;
    }
    public async getAllTasks(options:filteringOptions,ownerId:string):Promise<PaginatedTasks>{
        const {limit,page,order,status,priority}=options;
        const filter={
            owner:ownerId,
            ...(status&&{status}),
            ...(priority&&{priority}),
        };
        const skip=(options.page-1)*options.limit;


        const [tasks,totalTasks]=await Promise.all([
            this.taskModel.find(filter)
            .sort({createdAt:order==="asc"?1:-1})
            .skip(skip)
            .limit(options.limit),
            this.taskModel.countDocuments(filter)
        ]);
        const totalPages=Math.ceil(totalTasks/options.limit);
        return {tasks,totalTasks,currentPage:page,totalPages,limit};
        
        
    }
    public async getTaskById(taskId:string,ownerId:string):Promise<HydratedDocument<ITask> | null>{
        const task=await this.taskModel.findOne({_id:taskId,owner:ownerId});
        return task;
    }
    public async updateTask(taskData:UpdateTaskInput,ownerId:string):Promise<HydratedDocument<ITask> | null>{
        const { _id, title, description, status, priority, dueDate } = taskData;
        const task=await this.taskModel.findOneAndUpdate({_id,owner:ownerId}, {title,description,status,priority,dueDate},  { returnDocument: "after", runValidators: true });
        return task;
    }



}