import { validationResult } from "express-validator";
import Student from "../models/StudentModel.js";

const studentController = {
    

    async getAllStudent(req,res){
        try {
            const data = await Student.find({});
            return res.status(200).json({message : "students data get sucessfully...",data})
        } catch (error) {
            return res.status(400).json({message : error.message});
        }
    },

    async createStudent(req,res){
        try {

            const error = validationResult(req);
            if(error.array().length !=0){
                return res.json(error.array());
            } 

            const data = await Student.create(req.body);
            return res.status(201).json({message : "students created sucessfully...",data})
        } catch (error) {
            return res.status(400).json({message : error.message});
        }
    },

    async deleteStudent(req,res){
        try {
            let {id} = req.params;
            const data = await Student.findByIdAndDelete(id,req.body);
            return res.status(201).json({message : "students delete sucessfully...",data:{}})
        } catch (error) {
            return res.status(400).json({message : error.message});
        }
    },

    async updateStudent(req,res){
        try {
            let {id} = req.params;
            const data = await  Student.findByIdAndUpdate(id,req.body);
            return res.status(200).json({message : "student updated successfully",data:{}})
        } catch (error) {
            return res.message(400).json({message:"Something wrong"})
        }
    },

    async changeStudent(req,res){
        try {
            let {id} = req.params;
            let data = await  Student.findOneAndReplace({_id:id},req.body);
            return res.status(201).json({message : "student change successfully",data:{}})
        } catch (error) {
            return res.message(400).json({message:error.message})
        }
    },

};

export default studentController;