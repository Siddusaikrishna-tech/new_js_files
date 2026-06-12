const {readFile, writeFile} = require('fs')
const { result } = require('lodash')

// const getText= (path)=>{
//     return new Promise((resolve, reject)=>{
//         readFile(path, 'utf8', (err,data)=>{
//             if(err){
//                 reject(err)
//             }else{
//                 resolve(data)
//             }
//         })
//     })
// }

//instead of write the above we can use util.promisify functions 
//this automatically makes promise inside it
const util= require('util')
const readFilePromise= util.promisify(readFile)
const writeFilePromise= util.promisify(writeFile)


const start = async()=>{
    try{
        const first= await readFilePromise('./content/first.txt')
        const second= await readFilePromise('./content/second.txt')
        await writeFilePromise('./content/newResult.txt',
            `new writing ${first} , ${second}`
        )
        console.log(first,second)
    }
    catch(err){
        console.log(err)
    }
}
start();
// getText('./content/first.txt')
//     .then((result) => console.log((result)))
//     .catch((err) => console.log(err))

