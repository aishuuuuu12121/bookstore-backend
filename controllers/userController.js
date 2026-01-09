const User = require('../models/userModel')
const jwt = require('jsonwebtoken')

// Loigic for register

exports.userRegister=async(req,res)=>{
    console.log("Inside Register function");
    
    const { username, email, password}=req.body
    try{
    const existingUser = await User.findOne({email})
    if(existingUser){
        res.status(402).json("User already exist...")
    }else{
        const newUSer = new User({username,email,password})
        await newUSer.save()
        res.status(200).json({message:"Register Success",newUSer})
    }

}
catch(err){
    res.status(500).json(err)
}}

exports.userLogin=async(req,res)=>{
     console.log("Inside login function");
     const{email,password}=req.body
     try{
        const existingUser = await User.findOne({email})
        if(existingUser){
            if(existingUser.password==password){
                // token gen
                const token = jwt.sign({userMail:existingUser.email,role:existingUser.role}, process.env.jwtkey)
                console.log(token);
                
                res.status(200).json({message:"Login success",existingUser,token})
            }else{
                res.status(401).json("password mismatch")
            }

        }else{
            res.status(404).json("User not found")
        }

     }catch(err){
         res.status(500).json(err)
     }
}

// google login

exports.googleLogin = async (req, res) => {
    // console.log("Inside Google Login Function");
    const { username, email, password, profile } = req.body
    try {
        const existingUser = await User.findOne({ email })
        if (existingUser) {
            // token generation
            const token = jwt.sign({ userMail: existingUser.email, role: existingUser.role }, process.env.jwtKey)
            console.log(token);
            res.status(200).json({ message: "Google Login success", existingUser, token })
        }
        else {
            const newUser = new User({ username, email, password, profile })
            await newUser.save()
            // token generation
            const token = jwt.sign({ userMail: newUser.email, role: newUser.role }, process.env.jwtKey)
            console.log(token);
            res.status(200).json({ message: "Login success", existingUser: newUser, token })
        }
    }
    catch (err) {
        res.status(500).json(err)
    }
}