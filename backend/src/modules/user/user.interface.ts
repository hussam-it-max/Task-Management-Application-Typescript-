export interface IUser{
    username:string,
    email:string;
    password:string;
    createdAt?:Date;
    updatedAt?:Date;
}
export type SafeUser=Omit<IUser,"password">;

export interface RegisterInput{
    username:string;
    email:string;
    password:string;
}
export interface LoginInput{
    email:string;
    password:string;
}
