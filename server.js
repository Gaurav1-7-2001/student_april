const express =require('express');
const app =express();
const db= require('./db');
const bodyParser = require('body-parser');
app.use(bodyParser.json());

// import router
const studentRoutes =require('./routes/studentRoutes');
app.use('/student',studentRoutes);

app.listen(3000,()=>{
    console.log("listening on port 3000");
})


