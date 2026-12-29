import {z} from "zod";
import type { FieldValues,Path,UseFormSetError } from "react-hook-form";
import { ApiError } from "../../api/client";

const validationErrorSchema=z.object({
    errors:z.array(z.object({field:z.string().optional(),message:z.string()})),
});
export function applyServerErrors<T extends FieldValues>(error:unknown,setError:UseFormSetError<T>,fieldNames:readonly Path<T>[])
:void{
    if(!(error instanceof ApiError)){
        setError("root",{message:"Could not reach the server. Please try again"});
        return;
    }
    const parsed=validationErrorSchema.safeParse(error.details);
    if(parsed.success){
        let shownOnField=false;
        for(const item of parsed.data.errors){
            const field=fieldNames.find((name=>name=== item.field));
            if(field){
                setError(field,{message:item.message});
                shownOnField=true;
            }
        }
        if(shownOnField) return;
            
        
    }
    setError("root",{message:error.message})
}




