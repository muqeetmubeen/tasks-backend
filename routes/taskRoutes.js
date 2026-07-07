import express from "express";
import  {createTaskController, deleteTaskController, getALLTaskController, updateTaskController} from "../controllers/taskController.js";
import { authMiddleware } from '../middleware/authMiddleware.js'


const taskRouter = express.Router();

taskRouter.post("/create",authMiddleware,createTaskController);
taskRouter.put("/update/:id",authMiddleware,updateTaskController);
taskRouter.delete("/delete/:id",authMiddleware,deleteTaskController);
taskRouter.get("/getALL",authMiddleware,getALLTaskController );

export default taskRouter;