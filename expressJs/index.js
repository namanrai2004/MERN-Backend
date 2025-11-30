const express  = require('express')
const app = express()
// console.dir(app)

let port = 3000
app.listen(port,() =>{
    console.log(`app is listening on port`,port)
})


// app.get("/",(req,res) =>{
//     res.send("you are in naman")
// })
// app.get("/neha",(req,res) =>{
//      res.send("you are the one")
// })

// app.get("/:username/:id",(req,res) =>{
//     // console.log(req.params)
//     let {username,id} = req.params
//     res.send(`username is ${username}`)
// })
app.get("/search",(req,res) =>{
    // console.log(req.query)
    let {q} = req.query
    if(!q){
        res.send("<h1>Noo search</h1>")
    }
    res.send(`success query ${q}`)
})
// Nodemon package for automatically restart the server

// app.get("/*",(req,res) =>{
//     res.send("this path does not exist")
// })







