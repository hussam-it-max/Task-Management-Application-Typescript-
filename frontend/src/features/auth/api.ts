import { apiRequest,ApiError } from "../../api/client";
import { authResponseSchema,type LoginInput,type RegisterInput,type User } from "./schemas";

export async function getMe():Promise<User|null>{
    try{
        const data=await apiRequest("/user/me");
        return authResponseSchema.parse(data).user;
        



    }
    catch(error){
        if (error instanceof ApiError && error.status===401){
            return null;
        }
        throw error;
    
    }
}
export async function login (input:LoginInput):Promise<User>{
    const data=await apiRequest('/user/login',{method:"POST",body:input});
    return authResponseSchema.parse(data).user;
    }
    export async function register(input:RegisterInput):Promise<User>{
        const data=await apiRequest("/user/register",{method:"POST",body:input});
        return authResponseSchema.parse(data).user;

    }
    export async function logout(): Promise<void> {
  await apiRequest("/user/logout", { method: "POST" });
}
    
  


