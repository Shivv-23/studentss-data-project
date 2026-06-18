import { Router } from "express";
import studentController from "../controller/StudentController.js";
import validation from "../middlewares/validationmiddlewar.js";

const studentRouter = Router();

studentRouter.get('/',studentController.getAllStudent);
studentRouter.post('/',validation, studentController.createStudent);
studentRouter.delete('/:id',studentController.deleteStudent);
studentRouter.patch('/:id',studentController.updateStudent);
studentRouter.put('/:id',studentController.changeStudent)

export default studentRouter;