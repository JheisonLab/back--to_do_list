import {Router} from "express"
import {createTask, deleteTask, getAllTasks, getByIdTask, getByUserIdTask, updateActiveTask, updateDescriptionTask, updateStatusTask} from "../controllers/task.controller"
import { authMiddleware } from "../controllers/middlewares/auth.middleware"
import { validationTaskMiddleware } from "../controllers/middlewares/validation.middleware"

export const routerTask = Router()

routerTask.post("/create", [authMiddleware, validationTaskMiddleware], createTask);
routerTask.get("/getById/:id", [authMiddleware], getByIdTask);
routerTask.get("/getByUserId/:user_id", [authMiddleware], getByUserIdTask);
routerTask.get("getAll", [authMiddleware], getAllTasks);
routerTask.patch("/updateStatus/:id/:status", [authMiddleware], updateStatusTask);
routerTask.patch("/updateActive/:id/:active", [authMiddleware], updateActiveTask); 
routerTask.patch("/updateDescription/:id", [authMiddleware], updateDescriptionTask);
routerTask.delete("/deleteTask/:id", [authMiddleware], deleteTask);
