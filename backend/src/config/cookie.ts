import {CookieOptions} from "express";
export const AUTH_COOKIE_NAME="token";
export const authCookieOptions:CookieOptions={
    httpOnly:true,
    secure:process.env.NODE_ENV==="production",
    sameSite:"strict",
    maxAge:24*60*60*1000,
};
const {maxAge:_maxAge,...clearOptions}=authCookieOptions;
export const clearAuthCookieOptions=clearOptions;