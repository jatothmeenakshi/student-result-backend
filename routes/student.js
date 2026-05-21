const verifyToken=require('../middleware/auth')
const express = require('express')
const router = express.Router()
const { addStudent,getAllStudents,getStudent,addResult,deleteStudent } = require('../controllers/studentController')



router.post('/add',verifyToken, addStudent)
router.get('/all',verifyToken,getAllStudents)
router.get('/:rollNumber',verifyToken,getStudent)
router.put('/:rollNumber/result',verifyToken,addResult)
router.delete('/:rollNumber',verifyToken,deleteStudent)

module.exports = router