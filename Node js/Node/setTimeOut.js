// function john(){
//     console.log("hello");
// }
// setTimeout(()=>{
//     john();
// },2000)

// setTimeout(()=>{
//     console.log(1);
//     setTimeout(()=>{
//         console.log(2);
//         setTimeout(()=>{
//             console.log(3);
//         },2000)
//     },2000)
// },2000)

// const promise= new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         resolve("promise resolved");
//     },3000);
// });
// promise.then((message)=>{
//     console.log(message);
// })
// .catch((error)=>{
//     console.error("Error: "+error);
// });

// const fs = require("fs");
// fs.readFile("file.txt","utf-8",function(err,data){
//     if(err){
//         console.log(err.message);
//     }
//     else{
//         console.log(data);
//     }
// })

const fs = require("fs");
fs.promises.readFile("file.txt","utf8")
.then((data)=>{
    console.log(data);
})
.catch((error)=>{
    console.log(error);
});

