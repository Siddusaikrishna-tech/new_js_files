//http module is used to create a server
//server is the thing that takes a request from user and gives a result

const http= require('http');

const server = http.createServer((req,res)=>{
    // console.log(req)
    // res.write('welcome to our page')
    // res.end()
    if(req.url=== '/'){
        res.end('welcome to home page')
    }
    if(req.url=== '/about'){
        res.end('Here is our short history')
    }
    res.end(`
        <h1>OOPS!<h1>
        <p>w can't find what you are looking for</p>
        <a href= "/"> back home </a>
        `)
})

server.listen(5000)