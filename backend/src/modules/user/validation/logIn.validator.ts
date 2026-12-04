import { checkSchema } from "express-validator";
export const logInValidator=checkSchema({
    email:{
        in:["body"],
        isString:{errorMessage:"Email should be string"},
        trim:true,
        notEmpty:{errorMessage:"Email is required"},
        isEmail:{errorMessage:"pleas provide a vaild email address"},
        normalizeEmail:true,

    },
      password: {
    in: ["body"],
    isString: {
      errorMessage: "Password should be a string",
    },
    notEmpty: {
      errorMessage: "Password is required",
    },
    isLength: {
      options: {
        min: 8,
        max: 128,
      },
      errorMessage: "Password must be between 8 and 128 characters",
    },
  },   
})