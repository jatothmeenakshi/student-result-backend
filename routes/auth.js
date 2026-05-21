const express=require('express')
const router=express.Router()
const {login,signup}=require('../controllers/authController')
const verifyToken = require('../middleware/auth')

router.get('/profile', verifyToken, (req, res) => {
    res.json({ message: 'Welcome to your profile', user: req.user })
})
router.post('/login',login)
router.post('/signup',signup)
module.exports=router