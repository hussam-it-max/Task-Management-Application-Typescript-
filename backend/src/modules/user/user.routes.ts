import { inject,injectable} from "inversify";
import { UserController } from "./user.controller.js";
import { logInValidator } from "./validation/logIn.validator.js";
import { createUserValidator } from "./validation/createUser.validator.js";
import { validate } from "../../middleware/validate.middleware.js";
import { Router } from "express";
import { authenticate,optionalAuthenticate } from "../../middleware/authenticate.middleware.js";
@injectable()
export class UserRoute{
  public router:Router;
  constructor(@inject(UserController) private userController:UserController){
    this.router=Router();
    this.initializeRoutes();
  
  }
   private initializeRoutes():void{
    this.router.post('/register',createUserValidator,validate,this.userController.register.bind(this.userController));
    this.router.post('/login',logInValidator,validate,this.userController.logIn.bind(this.userController));
    this.router.post('/logout',this.userController.logOut.bind(this.userController));
    this.router.get("/me",authenticate,this.userController.getMe.bind(this.userController)); 
    this.router.get("/session", optionalAuthenticate, this.userController.getSession);

    }
    

}