const mongoose=require('mongoose');
const env=require('dotenv').config();
const dbURL=`mongodb://${process.env.HOST}:${process.env.DB_PORT}/productDB`;


async function checkConnection(){
    
    try{
       await  mongoose.connect(dbURL);
        console.log('successfully connected to MongoDB');

    }
    catch(error){
        console.log(error)
    }

};
console.log('Database global connection is working');
module.exports=checkConnection();