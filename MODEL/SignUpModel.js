const mongoose=require("mongoose");
const {Schema,Model}=mongoose;

const SignUpSchema=new Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:["Admin","Student","Visitor"]
    }
})

module.exports=mongoose.model("SignUpModel",SignUpSchema);