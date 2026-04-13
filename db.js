const mongoose =require('mongoose');

mongoose.connect('mongodb://localhost:27017/student_april');

const db=mongoose.connection;

db.on('connected',()=>{
    console.log("connected to mongodb....");
})

db.on('disconnected',()=>{
    console.log("disconnected to mongodb....");
})

db.on('error',(error)=>{
    console.log("error to mongodb....",error);
})

module.exports =db;