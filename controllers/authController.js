const jwt=require('jsonwebtoken')
const bcrypt = require('bcrypt')
const User = require('../models/User')

const login = async (req, res) => {
    if(!req.body.email || !req.body.password)
        return res.status(400).json({ message: 'Email and password are required', success: false })

    const user = await User.findOne({ email: req.body.email })
    if(!user)
        return res.status(400).json({ message: 'User not found', success: false })

    const isMatch = await bcrypt.compare(req.body.password, user.password)
    if(!isMatch)
        return res.status(400).json({ message: 'Invalid password', success: false })
    console.log('signing with secret:', process.env.JWT_SECRET)
    const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:'1h'})

    res.json({ message: 'Welcome ' + user.email, success: true ,token:token})
}

const signup = async (req, res) => {
    if(!req.body.email || !req.body.password)
        return res.status(400).json({ message: 'Email and password are required', success: false })

    const hashedPassword = await bcrypt.hash(req.body.password, 10)
    const user = new User({
        email: req.body.email,
        password: hashedPassword
    })

    await user.save()
    res.json({ message: 'User created successfully', success: true })
}

module.exports = { login, signup }
