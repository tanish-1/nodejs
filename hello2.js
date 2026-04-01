
// const {add,subtract} = require('./math2')
const math = require('./math2')
// console.log(add(2,3))// Output: 5
// console.log(subtract(2,3))// Output: -1
console.log(math.add(2,3))// Output: 5
console.log(math.subtract(5,5))// Output: -1

const fs = require('fs')

//Synchronous call , creates a file named test.txt and writes 'Hello World' in it
// fs.writeFileSync('hello.txt','Hello World')

//asynchronus call , creates a file named test.txt and writes 'Hello World' in it
fs.writeFile('hello2.txt','hello world async', (err)=>{})

// console.log(fs.readFileSync('./hello.txt','utf-8'))// returns the content of hello.txt file as a string

// fs.readFile('./hello2.txt','utf-8',(err,res)=>{
//     if(err){
//         console.log(err);
//     } else {
//         console.log(res);
//     }
// })// returns the content of hello2.txt file as a string ,async

fs.appendFileSync('./hello.txt',new Date().getDate().toString() + '\n');// appends the current date to the hello.txt file

//synchronous call , copies the content of hello.txt file to hello2.txt file
fs.cpSync('./hello.txt','./hello2.txt')

console.log(fs.statSync('./test.txt'));
