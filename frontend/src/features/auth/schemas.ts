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

export const   loginFormSchema=z.object({
    email:z.string().trim().min(1,"Email is required").pipe(z.email("pleas entre a valid email")),
    password:z.string().min(1,"Password is required"),
});
export const sessionResponseSchema = z.object({
  user: userSchema.nullable(),
});

export const registerFormSchema=z.object({
    username:z.string()
    .trim()
    .min(3,"username must be at least 3 characters")
    .max(100,"username musrt be at most 100 characters"),
    email:z.string()
    .trim()
    .min(1,"Email is required").pipe(z.email("Please entre a valid email")),
    password:z.string().min(8,"Password must be at least 8 characters")
    
})

export type LoginInput=z.infer<typeof loginFormSchema>;
export type RegisterInput=z.infer<typeof registerFormSchema>;