const express =require('express');
const app =express();
const db= require('./db');
const bodyParser = require('body-parser');
app.use(bodyParser.json());
require('dotenv').config();

// import router
const studentRoutes =require('./routes/studentRoutes');
app.use('/student',studentRoutes);

const PORT =process.env.PORT ||3000

app.listen(PORT,()=>{
    console.log("listening on port 3000");
})


