const express = require('express');
const app=express();
app.get("/",(req,res)=>{
    res.send("this is home page");
})
app.get("/problem/:id",(req,res)=>{
    const id = req.params.id;
    res.send(`this is my id ${id}`);
})

app.get("/search",(req,res)=>{
    const name = req.query.name;
    res.send(`my name is ${name}`);
})
app.listen(3000,()=>{
    console.log("this is my port:3000");
})
