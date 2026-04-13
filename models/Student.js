const mongoose =require('mongoose');

const studentSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    age:{
        type:Number,
    
    },
    class:{
        type:Number,
        required:true,
    },
    rollno:{
        type:Number,
        required:true
    },
    section:{
        type:String,
        enum:['A','B','C'] 
       }
})

const Student =mongoose.model('Student',studentSchema);

module.exports=Student;