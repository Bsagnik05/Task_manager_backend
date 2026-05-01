const mongoose=require("mongoose");

const taskSchema=mongoose.Schema({
    title:{
        type:String,
        require:[true,'title is required!']

    },
    description:{
        type:String,
        require:[true,'description is required!'],
        validate:{
            validator:(desc)=>{
                 if(desc.length>120) return false;return true },
                 message:()=>{'description must be less that 120 characters'}
        }

    },

    user_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"userModel",
        required:true

    },


    created:{
        type:Date,
        default:new Date(),
    }

},{versionKey:false});
module.exports=mongoose.model('productModel',taskSchema,'products');
console.log('productModel is working');