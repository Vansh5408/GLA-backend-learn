const express = require('express');
const app = express();
app.use((req,res,next)=>{
    console.log("Middlewire 1");
    next();
})
app.get("/",(req,res)=>{
    res.send("this is my home page")
})

app.listen(3000,()=>{
    console.log("local host is 3000");
})