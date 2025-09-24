const mongoose=require("mongoose")

const UserSchema=new mongoose.Schema({
    email:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true
    },
    // passwordResetToken:{
    //     type:String,
    // },
    // passwordResetExpires:{
    //     type:Date
    // }
})

module.exports=mongoose.model("User",UserSchema)