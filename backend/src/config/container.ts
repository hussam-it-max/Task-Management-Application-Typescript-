import { Container } from "inversify";
import { TaskService } from "../modules/task/task.service.js";
import {TaskController} from "../modules/task/task.controller.js";
import {TaskRoutes} from "../modules/task/task.routes.js";
import { TaskProvider } from "../modules/task/task.provider.js";
import { UserController } from "../modules/user/user.controller.js";
import { UserProvider } from "../modules/user/user.provider.js";
import { UserService } from "../modules/user/user.service.js";
import { UserRoute } from "../modules/user/user.routes.js";
export const container:Container=new Container();
//Task
container.bind<TaskService>(TaskService).toSelf().inSingletonScope();
container.bind<TaskController>(TaskController).toSelf().inTransientScope();
container.bind<TaskRoutes>(TaskRoutes).toSelf().inTransientScope();
container.bind<TaskProvider>(TaskProvider).toSelf().inSingletonScope();

//Users
container.bind<UserService>(UserService).toSelf().inSingletonScope();
container.bind<UserController>(UserController).toSelf().inSingletonScope();
container.bind<UserRoute>(UserRoute).toSelf().inTransientScope();
container.bind<UserProvider>(UserProvider).toSelf().inSingletonScope();



