const jwt=require('jsonwebtoken');
const env=require('dotenv').config();

async function checkAuth(req,res,next) {
    try{
       
        const authHeader= req.headers['authorization'];
        const token=authHeader.split(' ')[1];
        if(!token){
            res.status(200).json({'message':'token is not provided!'});
            
        }
        else{
           const decoded= jwt.verify(token,process.env.JWT_SECRET);
           req.user=decoded;
            next();
        }
    }
    catch(error){
         
        res.status(403).json(error)

    }
};
console.log('middleware is running!')
module.exports=checkAuth;