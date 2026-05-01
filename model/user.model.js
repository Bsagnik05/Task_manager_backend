const mongoose=require("mongoose");
 const userSchema=mongoose.Schema({

    name:{
        type:String,
        require:[true,'name is required!'],
        validate:{
            validator:(namevalue)=>{return (/^[A-Za-z\s]+$/).test(namevalue)},
            message:(props)=>`${props.value} is invalid!`
        }

    },
    email:{
        type:String,
        require:[true,'email is required!'],
        unique:true,
        validate:{
            validator:(emailvalue)=>{return (/^[^\s@]+@[^\s@]+\.[^\s@]+$/).test(emailvalue)},
            message:(props)=>`${props.value} is invalid!`
        }

    },
    pass1:{
        type:String,
        require:[true,'password in required!']

    }


 },{versionKey:false});

 module.exports=mongoose.model("userModel",userSchema,"users");
 console.log('userModel is working');