import { apiRequest } from "../../api/client";
import { authResponseSchema,sessionResponseSchema,type LoginInput,type RegisterInput,type User } from "./schemas";

export async function getSession(): Promise<User | null> {
  const data = await apiRequest("/user/session");
  return sessionResponseSchema.parse(data).user;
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

    
  


