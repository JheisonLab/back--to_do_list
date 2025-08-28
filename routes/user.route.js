import {Router} from "express";
import {createUser, deleteUser, loginUser, updateUser} from "../controllers/user.controller.js";
import { authMiddleware } from "../controllers/middlewares/auth.middleware.js";
import { validationUserMiddleware } from "../controllers/middlewares/validation.middleware.js";

export const routerUser = Router();

routerUser.post("/create", [validationUserMiddleware], createUser);
routerUser.post("/login", [validationUserMiddleware], loginUser);
routerUser.delete("delete/:id", [authMiddleware], deleteUser);
routerUser.patch("update/:id", [authMiddleware], updateUser);