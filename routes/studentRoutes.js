const express =require('express');
const Student = require('../models/Student');
const router =express.Router();


router.post('/',async(req,res)=>{
    try {
        const data =req.body;
         const newStudent =new Student(data);
         const response = await newStudent.save();
        console.log("data saved");
         res.status(200).json({response});

    } catch (error) {
        console.log(error);
        res.status(500).json({message:"internal server error"});
    }
});

// get 

router.get('/',async(req,res)=>{
    try {
        const data =await Student.find();
        console.log("data saved");
        res.status(200).json({data});
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"internal server error"});
    }
});

// paramterized api

router.get('/:section',async(req,res)=>{
    try {
        
        const section =req.params.section;
        if(section=="A" || section=='B' || section=='C'){
            const response =await Student.find({section:section});
            console.log("data fetch..");
            res.status(200).json({response})
        }else{
            return res.status(404).json({message :"section not found"});
        }


    } catch (error) {
        console.log(error);
        res.status(500).json({message :"internal server error"})
    }
})

router.put('/:id',async(req,res)=>{
    try {
        const studentId =req.params.id;
        const updateData =req.body;

        const response =await Student.findByIdAndUpdate(studentId,updateData,{
            new:true,
            runValidators:true
        });
        console.log("data updated");
        res.status(200).json({response});

        if(!response){
            return res.status(404).json({message:"id not found..."});
        }


    } catch (error) {
        console.log(error);
        res.status(500).json({message:"internal server error.."});
    }
});

// delete

router.delete('/:id',async(req,res)=>{
    try {
        const studentId =req.params.id;
        const response =await Student.findByIdAndDelete(studentId);
        console.log("data deleted");
        res.status(200).json({message:"data deleted"});

        if(!response){
            return res.status(404).json({message:"id not found"});

        }

    } catch (error) {
        console.log(error);
        res.status(500).json({message:"internal server error.."});
    }
})
module.exports =router;