const SignUpModel=require("../MODEL/SignUpModel");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");

require("dotenv").config();
const SignUp=async(req,res)=>{
    try
    {
        const {name,email,password,role}=req.body;
        //CHECKING THAT ALREADY EXIST OR NOT
        const Existing=await SignUpModel.findOne({email});
        if(Existing){
            return res.status(400).json({
                success:false,
                msg:"User Already Exist"
            })
        }

        //HASHING PASSWORD
        let hashPassword;
        try{
        hashPassword=await bcrypt.hash(password,10);
        }catch(err){
            return res.status(500).json({
                success:false,
                msg:"FAILED TO HASH PASSWORD"
            })
        }
        const Add=await SignUpModel.create({
            name,email,password:hashPassword,role
        });
        
         return res.status(200).json({
            success:true,
            msg:"SUCCESSFULLY INSERTED DATA"
        
        })
    }catch(err)
    {
        res.status(500).json({
            success:false,
            msg:"INTERNAL SERVER ERROR",
            error:err.error
        })
        console.log(err)
    }
}


//LOGIN
const Login=async(req,res)=>{
    try{
        const {email,password}=req.body;
        //VALIDATING
        if(!email || !password){
            return res.status(400).json({
                success:false,
                message:'PLEASE ENTER DETAILS CAREFULLY'
            })
        }

        let user=await SignUpModel.findOne({email});
        //IF A USER NOT REGISTERD
        if(!user){
            return res.status(400).json({
                success:false,
                message:'PLEASE REGISTER BEFORE LOGIN'
            })
        }
        const payload={
            email:user.email,
            id:user._id,
            role:user.role,
        }
        //VERIFY PASSWORD AND GENERATE JWT TOKEN
        if(await bcrypt.compare(password,user.password)){
            //PASSWORD MATCHED
            let token= jwt.sign(payload,
                               process.env.JWT_SECRET,
                              {
                               expiresIn:"2h"
                              });
            //console.log(user)
            user.token=token;
            //console.log(user)
            user.password="";
            //console.log(user)
            const options={
                expiresIn:new Date(Date.now()+3*24*60*60*1000),
                httpOnly:true
            }
            res.cookie("token",token,options).status(200).json({
                success:true,
                token,
                user,
                message:"USER LOGGED SUCCESSFULLY"
            })
        }else{
            //PASSWORD DO NOT MATCH
            return res.status(403).json({
                success:false,
                message:'PASSWORD INCORRECT'
            })
        }
    }catch(err){
        console.log(err)
        return res.status(500).json({
            success:false,
            message:"INTERNAL SERVER ERROR || LOGIN FAILURE",
            error:err.error 
        })
    }
}

module.exports={SignUp,Login};