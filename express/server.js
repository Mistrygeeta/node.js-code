const express = require('express');
require('dotenv').config()

const app = express();
const expressSession = require('express-session');


app.use(expressSession({
    secret:process.env.secret_key,
    resave: false,
    saveUninitialized :false
}));

app.get('/', (req, res)=>{
    req.session.name = 'Rahul'
    res.send("Home page")
});

app.get('/check',(req, res, next)=>{
    console.log(req.session.name);
    res.send('check')
})

app.listen(3000 ,()=>{
    console.log("server is started")
});