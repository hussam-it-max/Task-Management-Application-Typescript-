import { injectable ,inject} from "inversify";
import { TaskService } from "./task.service.js";
import { ITask, UpdateTaskInput,filteringOptions ,PaginatedTasks,CreateTaskInput} from "./task.interface.js";
import { Types } from "mongoose";



@injectable()

export class TaskProvider{
    constructor(@inject(TaskService) private taskService: TaskService){}
    public async createTask(taskData:CreateTaskInput,ownerId:string ): Promise<ITask> {
        const task = await this.taskService.createTask({...taskData,owner:new Types.ObjectId(ownerId)});
        return task;
    }
    public async getAllTasks(options:filteringOptions,ownerId:string)
    :Promise<PaginatedTasks>{
        const paginatedTasks=await this.taskService.getAllTasks(options,ownerId);
        return paginatedTasks;
    }
    public async getTaskById(taskId:string,ownerId:string):Promise<ITask | null>{
        const task=await this.taskService.getTaskById(taskId,ownerId);
        return task;
    }
    public async updateTask(taskData:UpdateTaskInput,ownerId:string):Promise<ITask | null>{
        const task=await this.taskService.updateTask(taskData,ownerId);
        return task;
    }


}