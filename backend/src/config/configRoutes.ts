import {container} from './container.js'
import {TaskRoutes} from "../modules/task/task.routes.js"
import { UserRoute } from '../modules/user/user.routes.js';
import { authenticate } from '../middleware/authenticate.middleware.js';
import {Application} from "express";
export function  configRoutes(app:Application):Application{
    const taskRouter:TaskRoutes=container.get<TaskRoutes>(TaskRoutes);
    const userRouter:UserRoute=container.get<UserRoute>(UserRoute);
    app.use('/task',authenticate,taskRouter.router);
    app.use('/user',userRouter.router);
    return app;
}



