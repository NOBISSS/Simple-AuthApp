const express=require("express");
const app=express();
const router=require("./ROUTES/SignUp");
const ConnectDB=require("./CONFIG/database");
const cookieParser=require("cookie-parser");
app.use(cookieParser());

app.use(express.json())
ConnectDB();
app.use("/api/v1",router)
app.get("/",(req,res)=>{
    res.send(`<h1>GET REQUESTED</h1>`);
})

app.listen(3000,()=>{
    console.log("SERVER STARTED");
})