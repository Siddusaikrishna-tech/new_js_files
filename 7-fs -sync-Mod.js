//fs module that allows you to interact with the files and folders on your computer
const {readFileSync, writeFileSync}= require('fs');
//the above command is same as
// const fs=require('fs');
// fs.readFileSync

console.log('start')
const first= readFileSync('./content/first.txt','utf8')
const second= readFileSync('./content/second.txt','utf8')
console.log(first,second)

writeFileSync('./content/second.txt', `I am changed file`)
writeFileSync(
    './content/result.txt',`I am new created file:${first}`,
    //to add to the end of the file 
    // (it does not overwrite or delete the existing content).
    {flag:'a'}
)
console.log('i am done')

//Drawback: If you are building a web server, 
// using synchronous methods will freeze the server 
// for every other user while it reads/writes a file.
//so we use async