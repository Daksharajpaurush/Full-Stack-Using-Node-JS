const express = require('express')
const app = express()

app.use((req,res,next)=>{
    console.log("This is my 1st middleware");
})

app.get("/",(req,res)=>{
    res.send("Hello this is my home page");
})

app.listen(3000,()=>{
    console.log("My server is running port on 3000")
})

app.use(express.json())   //This is middleware
const students = {
    name : "daksh",
    class : "Third",
    section : "G",
    "roll no.": 19
}
  
const notes = []

app.post("/notes",(req,res)=>{
    console.log(req.body)
    notes.push(req.body)
    res.status()
}) 