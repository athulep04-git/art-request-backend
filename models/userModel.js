const mongoose=require('mongoose')
const userschema=new mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    profile:{
        type:String,
        required:false
    },
    role:{
        type:String,
        required:false,
        default:"Art user"
    }
})
module.exports=mongoose.model('user',userschema)