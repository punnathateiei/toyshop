const prisma = require('../config/prisma')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

exports.register = async(req,res)=>{
    try{
        const {email, password } =req.body
        if(!email){
            return res.status(400).json({ message : 'Emaill is require'})
        }if(!password){
            return res.status(400).json({ message : 'password is require'})
        }

        const user = await prisma.user.findFirst({
            where:{
                email: email
            }
        })
        if(user){
            return res.status(400).json({ message: "Email already exits"})
        }
        // hashPassword
        const hashPassword = await bcrypt.hash(password,10)
        // register
        await prisma.user.create({
            data:{
                email: email,
                password: hashPassword
            }
        })
        
        res.send('register success')
    }catch(err){
        
        console.log(err)
        res.status(500).json({message : "Sercer Error"})
    }



    
}

exports.login = async(req,res)=>{
    try{
        const { email,password} = req.body
        //check emailand
        const user = await prisma.user.findFirst({
            where:{
                email:email
            }    
        })
        if(!user || !user.enabled){
            return res.status(400).json({ message: 'User mot found or not enabled'})
        }
        //check password
        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch){
            return res.status(400).json({message: 'Password Invarid'})
        }
        //create payload
        const payload = {
            id: user.id,
            email: user.email,
            role: user.role
        }
        //gen token
        jwt.sign(payload,process.env.SECRET,{expiresIn:'1d'},(err,token)=>{
            if(err){
                return res.status(500).json({message: 'Server Error'})
            }
            res.json({payload, token})
        })
    }catch(err){
        
        console.log(err)
        res.status(500).json({message : "Sercer Error"})
    }
}

exports.currentUser = async(req,res)=>{
    try{
        res.send('hello current user')
    }catch(err){
        console.log(err)
        res.status(500).json({message : "Sercer Error"})
    }
}

