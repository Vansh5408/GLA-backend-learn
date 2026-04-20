const express = require('express');
const app= express();

// POST - when we want to send the data to server  
// GET - when ever we want to data from server 
// Patch - for modification of data
// put - for updating of data
// delete - for delete the data
 // app.get(route,function(req,res),middlewire)

const myDetails = {
    name: 'Vansh Jindal',
    age: 20,
    height: 175,
    college: 'GLA University',
    address: 'Saharanpur,UP'
}

app.listen(3000, () => {
    console.log("Listening on port:3000");
})

app.get('/', (req, res) => {
    res.json(`My name is ${myDetails.name}`);
})

app.get('/about', (req, res) => {
    res.json(myDetails)
})  

app.get('/contact', (req, res) => {
    res.send('Email: connectme.vansh@gmail.com')
})