import {Model,model,Schema} from 'mongoose';
import {ITask} from  "./task.interface.js"
import { transpileModule } from 'typescript';

const taskSchema: Schema<ITask>=new Schema({
    owner:{
        type:Schema.Types.ObjectId,
        ref:"User",
        required:true,
        index:true,

    },
    title:{
        type:String,
        required:true,
        trim:true,
        maxLength:100,
    },
    description:{
        type:String,
        required:true,
    trim:true},
        status:{
            type:String,
            enum:['todo','inProgress','completed'],
            default:'todo'
        },
        priority:{
            type:String,
            enum:['low','medium','high'],
            default:'medium'
        },
        dueDate:{
            type:Date,
            required:[true,'Due date is required']
        }
        


},
{timestamps:true}
);  

const Task:Model<ITask>=model('Task',taskSchema);
export default Task;