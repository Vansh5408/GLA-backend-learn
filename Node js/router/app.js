const express = require('express');
// const router=express.Router();
// router.get('/',(req,res)=>{
//     res.send("get all books");
// })
// router.post('/',(req,res)=>{
//     res.send("create a new books");
// })
// module.exports=router;

const app=express();
const auth=(req,res,next)=>{
    if(req.query.token==='123'){
        next();
    }
    else{
        res.send("unauthorized");
    }
}
app.use(auth);

app.get('/', (req, res) => {
    res.send('hey');
})

app.get('/secure',auth,(req,res)=>{
    res.send('secure page');
})
app.listen(3000,()=>{
    console.log("server is running on port 3000");
})