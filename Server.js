const express = require("express")

const app =  express()

app.get('/',(req,res)=>{
    res.send("hello backend")
})

app.get('/about',(req,res)=>{
    res.send("this is a about page")
})

app.listen(3000)