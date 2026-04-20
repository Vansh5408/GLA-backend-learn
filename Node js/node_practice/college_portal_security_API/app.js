const express = require('express');
const app= express();
app.use('/calculate',calcRoute);
app.get('/',(req,res)=>{
    res.send("welcome to college student poratl");
})

app.get('/profile',(req,res)=>{
    res.send("welcome to college student poratl");
})
app.get('/special',auth,role=admin,()=>{

})