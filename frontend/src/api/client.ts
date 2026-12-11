const BASE_URL="/api";
export class ApiError extends Error{
    readonly status:number;
    readonly details:unknown;
    constructor(status:number,message:string,details?:unknown){
        super(message);
        this.name="ApiError";
        this.status=status;
        this.details=details;
    }

}
    type RequestOptions={
        method?:"GET"|"POST"|"PUT"|"PATCH"|"DELETE";
        body?:unknown;
    };
    export async function  apiRequest(path:string,options:RequestOptions={}):Promise<unknown>{
        const {method="Get",body}=options;
        const response=await fetch(`${BASE_URL}${path}`,{
            method,
            credentials:"include",
            headers:body !==undefined? {"Content-Type":"application/json"}:undefined,
            body:body!==undefined? JSON.stringify(body) :undefined,
        });
        const text=await response.text();
        const data:unknown=text? JSON.parse(text):null;
        if(!response.ok){
            throw new ApiError(response.status,getErrorMessage(data),data);
            
        }
        return data;


    }
    function getErrorMessage(data: unknown): string {
  if (typeof data === "object" && data !== null) {
    if ("message" in data && typeof data.message === "string") {
      return data.message;
    }
    if ("errors" in data && Array.isArray(data.errors) && data.errors.length > 0) {
      const first: unknown = data.errors[0];
      if (typeof first === "object" && first !== null && "message" in first && typeof first.message === "string") {
        return first.message;
      }
    }
  }
  return "Something went wrong";
}