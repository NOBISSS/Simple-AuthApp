const mongoose=require("mongoose");
require("dotenv").config();

const ConnectDB=()=>{
    mongoose.connect("mongodb://localhost:27017/AuthApp",{}).then(()=>{
        console.log("DB CONNECTED SUCCESSFULLY");
    }).catch((err)=>{
        console.log("DB FAILED TO CONNECT ");
        console.log(err);
        process.exit(1);
    })
}

module.exports=ConnectDB;