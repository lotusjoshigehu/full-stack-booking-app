const express=require("express")
const cors=require("cors")
const app=express()
const busconnection=require("./connection/bookingconnection")
const bookingroutes=require("./routes/bookingroutes")

app.use(express.json())
app.use(cors())
app.use(bookingroutes)

busconnection.sync({force:true}).then(()=>
{
  app.listen(3000,(err)=>
{
    console.log("server is running")
})
})
.catch((err)=>
{
    console.log(err)
})

