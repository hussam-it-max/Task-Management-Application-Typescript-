import { HydratedDocument,Types } from "mongoose";

export interface ITask{
    title:string;
    description:string;
    status:'todo'|'inProgress'|'completed';
    priority:'low'|'medium'|'high';
    dueDate:Date;
    owner:Types.ObjectId;
}
export type CreateTaskInput = Omit<ITask, "owner" | "status" | "priority"> &
  Partial<Pick<ITask, "status" | "priority">>;
  export interface UpdateTaskInput extends Partial<Omit<ITask,"owner">>{
    _id:string;
}
export interface filteringOptions {
        limit:number;
        page:number;
        order:'desc'|'asc';
        status?:"todo"|"inProgress"|"completed";
        priority?:"low"|"medium"|"high";
    }
export interface PaginatedTasks{
        tasks:HydratedDocument<ITask>[];
        totalTasks:number;
        currentPage:number;
        totalPages:number;
        limit:number;
    };
    export type NewTask=CreateTaskInput & {owner:Types.ObjectId};


