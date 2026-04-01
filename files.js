const fs = require('fs');

//Synchronous call , creates a file named test.txt and writes 'Hello World' in it
// fs.writeFileSync('./test.txt', 'hii , Hello World');


//Asynchronous call , creates a file named test.txt and writes 'Hello World' in it
// fs.writeFile('./test.txt', 'hii , Hello World , Async', (err) => {})

//Synchronous call , reads the content of contacts.txt file and returns it as a string
// const contacts = fs.readFileSync('./contacts.txt', 'utf-8');
// console.log(contacts);

//Asynchronous call , reads the content of contacts.txt file and returns it as a string
// fs.readFile('./contacts.txt', 'utf-8',(ree,res)=>{
//     if(ree){
//         console.log(ree);
//     } else {
//         console.log(res);
//     }
// })

//synchronous call , appends the current date to the test.txt file
// fs.appendFileSync('./test.txt',new Date().getDate().toString() + '\n');

//synchronous call , copies the content of test.txt file to test2.txt file
// fs.cpSync('./test.txt','./test2.txt');

// fs.unlinkSync('./test2.txt');

// synchronous call , returns the stats of test.txt fil e
console.log(fs.statSync('./test.txt'));