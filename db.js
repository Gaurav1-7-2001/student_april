const mongoose =require('mongoose');
require('dotenv').config();

// const mongodb_url=process.env.MONGODB_LOCAL
const mongodb_url=process.env.MONGODB

mongoose.connect(mongodb_url);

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