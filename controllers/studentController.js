const Student=require('../models/Student')
const addStudent=async(req,res)=>{
    if(!req.body.name||!req.body.rollNumber||!req.body.branch||!req.body.phone)
      return res.status(400).json({message:'All field are require',success:false})
    const student=new Student({
        name:req.body.name,
        rollNumber:req.body.rollNumber,
        branch:req.body.branch,
        phone:req.body.phone,
        result:[]
    })
    await student.save()
    res.json ({message:'Student added successfully',success:true})
   
    }
    const getAllStudents=async(req,res)=>{
    const students=await Student.find()
    res.json({students:students,success:true})
   }
   const getStudent=async(req,res)=>{
    const student=await Student.findOne({rollNumber:req.params.rollNumber})
    res.json({student:student,success:true})
   }
   const addResult=async(req,res)=>{
    const student=await Student.findOneAndUpdate(
       {rollNumber:req.params.rollNumber},{$push:{results:{subject:req.body.subject,marks:req.body.marks}}} 
    )
    res.json({message:'Result added successfully',success:true})
}
    const deleteStudent=async(req,res)=>{
        const student=await Student.findOneAndDelete({rollNumber:req.params.rollNumber})
        res.json({student:student,success:true})
    }

     module.exports={ addStudent,getAllStudents,getStudent,addResult,deleteStudent}