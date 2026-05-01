const express=require('express');
const cors=require('cors');
const env=require('dotenv').config();
const db=require('./database/db');

const app=express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));

const host=process.env.HOST;
const port=process.env.PORT;

const userRouter=require("./routes/user.routes");
const taskRouter=require("./routes/task.routes");

app.get('/',(req,res)=>{
    res.send('<h1>Welcome to tasks_Manager</h1>');

});

app.use('/api/user',userRouter);
app.use("/api/product",taskRouter);

app.listen(port,host,()=>{
    console.log(`server has started at http://${host}:${port}/`)
});

