import { Request, Response } from "express";
import User from "../models/user.model";

export const getUsers = async (req: Request, res: Response) : Promise<void>=> {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

export const addUser = async (req: Request, res: Response) : Promise<void>=>{
    try {
            const user = new User(req.body);
            await user.save();
            res.status(201).json(user);
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
}
export const updateUser=async(req:Request,res:Response)=>{
    try{
        const {id}=req.params;
        const u=await User.findByIdAndUpdate(id,req.body,{new:true});
        if(u){
            res.status(200).json({ message: "User updated successfully" });
        }
    }
        catch(err){
            res.status(500).json({msg:"Server Error"});
        }
}

export const deleteUser=async(req:Request,res:Response):Promise<void>=>{
    try{
        const {id}=req.params;
        const u=await User.findByIdAndDelete(id);
        if(!u){
          //return res.status(404).json({msg:"User not found"});
         return;
        }
       res.status(200).json({msg:"User deleted successfully"});
    }
    catch(err){
        res.status(500).json({msg:"Server error"});
    }
}