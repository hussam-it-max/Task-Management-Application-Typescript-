import {z} from "zod";
export const userSchema= z.object({
    _id:z.string(),
    username:z.string(),
    email:z.string(),
    createdAt:z.string().optional(),
    updatedAt:z.string().optional(),

})
export type User=z.infer<typeof userSchema>;

export const authResponseSchema=z.object({
    user:userSchema,
});

export type LoginInput={email:string;password:string};
export type RegisterInput={username:string;email:string;password:string}