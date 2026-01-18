const user=require('../models/userModel')

exports.userRegister=async(req,res)=>{
    console.log("inside register");
    const {username,email,password}=req.body
    const existingUser=await user.findOne({email})
    if(existingUser){
        res.status(400).json("already exist")
    }
    else{
        const newuser=new user({email,username,password})
        await newuser.save()
        res.status(200).json({message:"user added",newuser})
    }
}

exports.userLogin=async(req,res)=>{
    const {email,password}=req.body
    try{
        const existingUser=await user.findOne({email})
        if(existingUser){
            if(existingUser.password==password){
                res.status(200).json({message:"login success",existingUser})
            }
            else{
                res.status(401).json("password missmatch")
            }
        }
        else{
            res.status(404).json("user not found")
        }
    }
    catch(error)
    {
        res.status(500).json(error)
    }
}