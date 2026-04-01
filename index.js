const http = require('http');
const fs = require('fs');
const server = http.createServer((req, res) => {
    const log = `${Date.now()}: ${req.url} New Req Received\n`
     fs.appendFile('log.txt',log , (err,data)=>{
         switch (req.url) {
            case '/':
                res.end('Hello from the server!');
                break;
            case '/about':
                res.end('This is the about page');
                break;
            default:
                res.end('404 - Page not found');
         }
     })
  
})
server.listen(8000,()=> console.log('server started!'))