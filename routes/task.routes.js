const express = require("express");
const taskRouter = express.Router();
const taskModel = require('../model/task.model');
const checkAuth=require("../middleware/auth")




taskRouter.get('/all',checkAuth, async (req, res) => {
    try {
        const tasks = await taskModel.find({user_id:req.user.user_id});

        res.status(200).json(tasks);
    }
    catch (error) {
        res.status(403).json(error);
    }

});

taskRouter.post('/add',checkAuth, async(req,res)=>{
    try{
        const task=await taskModel.insertOne({
            title:req.body.title,
            description:req.body.desc,
            user_id:req.user.user_id,
        });
        if(!task){
            res.status(200).json({'message':'cannot add new task!'});
        }
        else{
            res.status(200).json({'message':'task added successfully'});
        }

    }
    catch(error){
        res.status(403).json(error);
    }

});

taskRouter.get("/show/:pid",checkAuth, async(req,res)=>{
    try{
        const taskObj=await taskModel.findOne({_id:req.params.pid, user_id:req.user.user_id });
        if(!taskObj){
            res.status(200).json({'message':'no product found!'});
        }
        else{
            res.status(200).json(taskObj);
        }

    }
    catch{
        res.status(403).json(error);
    }
});

taskRouter.put("/update/:pid",checkAuth,async(req,res)=>{
    try{
        const taskUpdt=await taskModel.updateOne(
            {_id:req.params.pid, user_id:req.user.user_id},{$set:{
                title:req.body.title,
                description:req.body.desc,
            }});
            if(!taskUpdt){
                res.status(200).json({'message':'cannot update product!'});
            }
            else{
                res.status(200).json({'message':'product updated successfully'});
            };

    }
    catch{
        res.status(403).json(error);
    }
});

taskRouter.delete("/delete/:pid",checkAuth,async(req,res)=>{
    try{
        const taskDlt=await taskModel.deleteOne({_id:req.params.pid, user_id:req.user.user_id});
        if(!taskDlt){
            res.status(200).json({"message":"cannot delete product!"});
        }
        else{
             res.status(200).json({"message":"product deleted successfully!"});
        }

    }
    catch{
        res.status(403).json(error);
    }
});



console.log('taskRouter is working');
module.exports=taskRouter;