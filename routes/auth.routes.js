import { Router } from "express";
import { validate,registerSchema,loginSchema} from "../middlewares/auth_middleware.js";
import {signup,login,logout} from "../controller/auth.controller.js"
const routes = Router()

routes.post("/signup",validate(registerSchema), signup);
routes.post("/login",validate(loginSchema), login);
routes.post("/logout", logout);

export default routes