import { useCallback,useMemo,useEffect,useState,type ReactNode } from "react";
import * as authApi from "./api";
import { AuthContext,type AuthContextValue,type AuthStatus } from "./AuthContext";
import type { LoginInput,RegisterInput,User } from "./schemas";

export function AuthProvider({children}:{children:ReactNode}){
    const [user,setUser]=useState<User|null>(null);
    const [status,setStatus]=useState<AuthStatus>("loading");


    useEffect(()=>{
        let ignore=false;
        authApi.getSession().then((me)=>{
            if(ignore) return;
            setUser(me);
            setStatus(me ? "authenticated" : "unauthenticated");
        })
        .catch(()=>{
            if(ignore) return;
            setUser(null);
            setStatus("unauthenticated");
        });
        return ()=>{
            ignore=true;
        }

    },[]);

    const login=useCallback(async(input:LoginInput)=>{
        const loggedInUser=await authApi.login(input);
        setUser(loggedInUser);
        setStatus("authenticated");
    },[]);

    const register=useCallback(async(input:RegisterInput)=>{
        const newUser=await authApi.register(input);
        setUser(newUser);
        setStatus("authenticated");
    },[]);

    const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } finally {
      setUser(null);
      setStatus("unauthenticated");
    }
  }, []);

 const value=useMemo<AuthContextValue>(
    ()=>({user,status,login,register,logout} ),[user,status,login,register,logout]
 );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
        
  


