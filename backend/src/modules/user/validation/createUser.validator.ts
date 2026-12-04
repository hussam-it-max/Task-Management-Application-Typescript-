import { checkSchema } from "express-validator";
export const createUserValidator=checkSchema({
    username:{
        in:["body"],
        isString:{errorMessage:"username should be string"},
        trim:true,
        notEmpty:{errorMessage:"username is equired"},
        isLength:{
            options:{
                min:3,
                max:30
            },
            errorMessage:"Username must be between 3 and 30 characters",
        },
        matches:{
            options: /^[a-zA-Z0-9_]+$/,
            errorMessage:"Username can only contain letters,numbers and underscoress",
        }
    },
  email: {
    in: ["body"],
    isString: {
      errorMessage: "Email should be a string",
    },
    trim: true,
    notEmpty: {
      errorMessage: "Email is required",
    },
    isEmail: {
      errorMessage: "Please provide a valid email address",
    },
    normalizeEmail: true,
  },
  password:{
    in:["body"],
    isString: {
      errorMessage: "password should be a string",
    },
    isLength:{
        options:{
            min:8,
            max:128,
        },errorMessage: "Password must be between 8 and 128 characters",
    },
    
  }
})