require('dotenv/config')
const mongoose=require('mongoose')
const express=require('express')
const app=express()
app.use(express.json())
const studentRouter=require('./routes/student')
const authRouter=require('./routes/auth')
app.get('/',(req,res)=>{
res.send('Hello World')
})
app.use('/auth',authRouter)
app.use('/student', studentRouter)
console.log('MONGO_URI:', process.env.MONGO_URI)
mongoose.connect(process.env.MONGO_URI)
    .then(()=>console.log('MongoDB connected'))
    .catch((err)=>console.log('Error:',err))

app.listen(3000,()=>{
    console.log('Serve is running on port 3000')

})