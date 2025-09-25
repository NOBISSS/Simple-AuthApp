const {SignUp,Login} = require("../CONTROLLER/SignUpController");
const router=require("express").Router();
const {auth,isStudent,isAdmin}=require("../MIDDLEWARE/Auth");

router.post("/SignUp",SignUp)
router.post("/Login",Login)

//TESTING MIDDLEWARE
router.get("/test",auth,(req,res)=>{
    res.json({
        success:true,
        msg:"Welcome TO The Protected route for Testing"
    })
})

router.get("/student",auth,isStudent,(req,res)=>{
    res.json({
        success:true,
        msg:"Welcome TO The Protected Route For Students"
    }) 
})

router.get("/admin",auth,isAdmin,(req,res)=>{
    res.json({
        success:true,
        msg:"Welcome TO The Protected Route For Admin"
    })
})
module.exports=router;