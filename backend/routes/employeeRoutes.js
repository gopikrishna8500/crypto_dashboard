const express=require('express');
const router=express.Router();

let employees=[];

router.get('/',(req,res)=>{
    res.json(employees);
});

router.post('/',(req,res)=>{
    const{name,email,role}=req.body;
    if(!name|| !email|| !role){
        return res.status(400).json({error:"All fields are required"});
    }
    const newEmployee={id:Date.now(),name,email,role};
    employees.push(newEmployees);
    res.status(201).json(newEmployee);

});
module.exports=router;