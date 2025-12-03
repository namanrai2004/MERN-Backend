const exp = require("express")
const path = require("path");
const app = exp()

const port = 3000
app.listen(port,() =>{
    console.log("App is listening...",port)
})

app.set("view engine","ejs")
app.set("views",path.join(__dirname,"/views"))

app.get('/ig/:username',(req,res) =>{
    const instagram = require('../data.json')
    let {username} = req.params
    let data = instagram[username]
    // console.log(data)
    if(data){
        res.render('insta.ejs',{data})
    } else{
        res.render('error.ejs')
    }
})







// app.get("/",(req,res) =>{
//     res.render("home.ejs")  
// })
// app.get("/hello",(req,res) =>{
//     res.send("hello")
// })

// app.get('/rollDice',(req,res) =>{
//     let dice = Math.floor(Math.random()*10+1)
//     res.render('dice.ejs',{dice})
// })

// app.get('/ig/:username',(req,res) =>{
//     let followers = ['naman','neha','rhea']
//     let {username} = req.params

//     // res.send(username)
//     res.render('insta.ejs',{username,followers})
// })





