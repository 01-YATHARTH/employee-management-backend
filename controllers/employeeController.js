const Employee = require("../models/Employee");

exports.createEmployee = async (req,res)=>{
try{

const employee = new Employee(req.body);

const savedEmployee = await employee.save();

res.status(201).json(savedEmployee);

}
catch(err){

res.status(400).json({message:err.message});

}
};