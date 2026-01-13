const http = require('http');

const server = http.createServer((req, res)=>{
    if(req.url=== '/'){
        res.end('welcome to our home page')
    };
    if(req.url==='/about'){
        res.end('about page')
    }
});


server.listen(3000,()=>{
    console.log("server is running on port 3000")
});