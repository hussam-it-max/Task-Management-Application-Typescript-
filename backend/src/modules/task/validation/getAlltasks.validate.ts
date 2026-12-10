import {checkSchema} from "express-validator";
export const getAllTasksValidator=checkSchema({
    limit:{
        in:["query"],
        optional:true,
        isInt:true,
        toInt:true,
        errorMessage:"limit should be a number"

    },
    page:{
        in:["query"],
        optional:true,
        errorMessage:"page should be a number",
        isInt:{
            options:{min:1},
            errorMessage:"page should be a positive integer"
        },
        toInt:true,

    },
    order:{
        in:["query"],
        optional:true,
        isIn:{
            options:[["asc","desc"]],
            errorMessage:"order should be either asc or desc"
        }
    },
    status:{
        in:["query"],
        optional:true,
        isIn:{
            options:[['todo','inProgress','completed']],
            errorMessage:"status  should be either ToDo or InProgress or Completed"     
        }
    },
    priority:{
        in:["query"],
        optional:true,
        isIn:{
            options:[["low","medium","high"]],
            errorMessage:"status should be either low or medium or high"
        }
    }
})