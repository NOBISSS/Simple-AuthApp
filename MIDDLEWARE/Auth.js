// auth,isStudent,isAdmin;
const jwt=require("jsonwebtoken");
require("dotenv").config();

//TOKEN VERIFICATION ||  AUTHENTICATION CHECKING 
exports.auth=(req,res,next)=>{
    try{ 
        //EXTRACT JWT TOKEN
        //HEADER,BODY,COOKIE JWT TOKEN FETCH FROM THREE PLACE
        //WAYS TO FETCH TOKEN FROM:
        console.log("COOKIE KE UNDER KA TOKEN:",req.cookies.token);
        console.log("BODY KE UNDER KA TOKEN:",req.body?.token);
        console.log("HEADER KE UNDER KA TOKEN:",req.header("Authorization").replace("BEARER ",""))

        const token=req.header("Authorization").replace("BEARER ","");
        
        if(!token || token===undefined){
            return res.status(401).json({
                success:false,
                message:"TOKEN NOT AVAILABLE"
            });
        }

        //VERIFY THE TOKEN 
        try{
            const decode=jwt.verify(token,process.env.JWT_SECRET)
            console.log(decode);
            req.user=decode;
        }catch(err){
            console.log(err)
            return res.status(401).json({
                success:false,
                message:"TOKEN IS INVALID"
            })
        }
        next();
    } catch(err) {
            console.log(err)
            return res.status(401).json({
                success:false,
                message:"SOMETHING WENT WRONG!!,While Verifying TOken"
            });
    }
}


//AUTHORIZATION CHECKING
exports.isStudent=(req,res,next)=>{
        try{
            if(req.user.role!=="Student") {
                return res.status(401).json({
                success:false,
                message:"PROTECTED ROUTE FOR STUDENT"
                })
            }
            next();
        }catch(err){
                return res.status(500).json({
                success:false,
                message:"INTERNAL SERVER ERROR"
            })
        }
}

exports.isAdmin=(req,res,next)=>{
        try{
            if(req.user.role!=="Admin") {
                return res.status(401).json({
                success:false,
                message:"PROTECTED ROUTE FOR Admin"
                })
            }
            next();
        }catch(err){
                return res.status(500).json({
                success:false,
                message:"INTERNAL SERVER ERROR"
            })
        }
}