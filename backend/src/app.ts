import "reflect-metadata";
import { env } from "./config/env.js";
import cors from "cors";
import express ,{Express} from "express";
import cookieParser from "cookie-parser";
const app: Express = express();
app.use(cors({
    origin:env.CLIENT_URL,
    credentials:true,
}));
app.use(express.json());
app.use(cookieParser());
import {configRoutes} from "./config/configRoutes.js";
configRoutes(app);
export default app;