const express = require('express');
const app = express();

app.get("/", function(req, res){
    res.send("Ola")
});

app.get("/login", function(req, res){
    res.sendFile(__dirname + "/html/login.html")   
});



app.listen(5150, function(){
    console.log("Servidor rodando")
});