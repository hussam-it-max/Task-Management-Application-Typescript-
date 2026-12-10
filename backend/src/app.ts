import "reflect-metadata";
import express ,{Express} from "express";
import cookieParser from "cookie-parser";
const app: Express = express();
app.use(express.json());
app.use(cookieParser());
import {configRoutes} from "./config/configRoutes.js";
configRoutes(app);
export default app;