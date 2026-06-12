
//npm i package name
//npm uninstall package name

const {readFile} = require('fs')

console.log('started first task')

readFile('./content/first.txt','utf8',(err,result)=> {
    if(err){
        console.log(err)
        return
    }
    console.log(result)
    console.log('completed first task') 
    //the above will get printed later bcz we just used readFile which is async
})
console.log('starting next task')

//here we offloading readfile task 
