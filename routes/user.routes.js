const express=require('express');
const userRouter=express.Router();
const env=require("dotenv").config();
const bcrypt=require('bcryptjs')
const jwt=require('jsonwebtoken');
const userModel=require("../model/user.model");
const db=require('../database/db');

function genHashPass(input){
    const saltRound=10;
    const hashed=bcrypt.hashSync(input,saltRound);
    return hashed;
}

userRouter.post('/signup',async(req,res)=>{
   try{
     const userObj=await userModel.insertOne({
        name:req.body.name,
        email:req.body.email,
        pass1:genHashPass(req.body.pass1),

    });
    if(!userObj){
        res.status(200).json({'message':'unable to signup!'})
    }
    else{
        res.status(200).json({'message':'signup successfull!'})
    }
   }
   catch(error){
    res.status(403).json(error);
   }


});

userRouter.post('/login',async(req,res)=>{
    try{
        const userObj=await userModel.findOne({ email : req.body.email});
        if(userObj){
            const pass1=req.body.pass1;
            const dbPass=userObj.pass1;
            if(bcrypt.compareSync(pass1,dbPass)){
                const token= jwt.sign({'user_id':userObj._id},process.env.JWT_SECRET,{'expiresIn':'1h'});
                res.status(200).json({'message':'login successful',user:userObj,token})
            }
            else{
                res.status(200).json({'message':'invalid userid or password'});
            }
        }
        else{
            res.status(200).json({'message':'no such user found!'})
        }

    }
    catch(error){
        console.log(error);
    };
});
module.exports=userRouter;
console.log('userRouter is working');