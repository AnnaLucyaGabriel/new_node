/*const http=require('http');
const server=http.createServer((req,res)=>{if(req.url=='/home'){res.end('Welcome to Home Page');}
if(req.url=='/profile'){res.end('Welcome to Profile Page');}
res.end('Invalid URL');});
server.listen(3000)*/
const express=require('express');
const app=express();
app.get('/',(req,res)=>{res.send('Welcome to Home Page');});
app.get('/profile',(req,res)=>{res.send('hello this is your profile');});
app.get('/help',(req,res)=>{res.send('helpline')})
app.listen(3000,()=>{console.log("Port 3000");

})